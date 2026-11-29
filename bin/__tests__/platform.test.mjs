import assert from "node:assert/strict";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import {
  binDir,
  configBase,
  configDir,
  dataBase,
  dataDir,
  dataName,
  legacyDataDir,
  nvimEnvironment,
  stateBase,
  stateDir,
} from "../lib/paths.mjs";
import {
  cleanEnvPath,
  executableExtensions,
  findExecutable,
  forwardableSignals,
  isWindows,
  needsShell,
} from "../lib/platform.mjs";

test("signal forwarding and shell detection match the platform", () => {
  assert.deepEqual(
    forwardableSignals(),
    isWindows
      ? ["SIGINT", "SIGTERM", "SIGBREAK"]
      : ["SIGINT", "SIGTERM", "SIGHUP"],
  );
  assert.equal(needsShell("C:\\bin\\nvim.cmd"), isWindows);
  assert.equal(needsShell("nvim.BAT"), isWindows);
  assert.equal(needsShell("/usr/bin/nvim"), false);
});

test("nvim environment pins the same XDG bases as the launcher", () => {
  const root = mkdtempSync(join(tmpdir(), "nazovim-env-"));
  const previousConfig = process.env.XDG_CONFIG_HOME;
  const previousData = process.env.XDG_DATA_HOME;
  const previousState = process.env.XDG_STATE_HOME;
  try {
    const config = join(root, "config");
    const data = join(root, "data");
    const state = join(root, "state");
    process.env.XDG_CONFIG_HOME = config;
    process.env.XDG_DATA_HOME = data;
    process.env.XDG_STATE_HOME = state;

    assert.equal(dataDir(), join(data, dataName()));
    assert.equal(legacyDataDir(), join(data, dataName("nvim-nazozokc")));
    assert.equal(stateDir(), join(state, dataName()));

    const env = nvimEnvironment();
    assert.equal(env.NVIM_APPNAME, "nazovim");
    assert.equal(env.XDG_CONFIG_HOME, config);
    assert.equal(env.XDG_DATA_HOME, data);
    assert.equal(env.XDG_STATE_HOME, state);
  } finally {
    if (previousConfig === undefined) delete process.env.XDG_CONFIG_HOME;
    else process.env.XDG_CONFIG_HOME = previousConfig;
    if (previousData === undefined) delete process.env.XDG_DATA_HOME;
    else process.env.XDG_DATA_HOME = previousData;
    if (previousState === undefined) delete process.env.XDG_STATE_HOME;
    else process.env.XDG_STATE_HOME = previousState;
    rmSync(root, { recursive: true, force: true });
  }
});

test("state base is explicit even when XDG_STATE_HOME is unset", () => {
  const previous = process.env.XDG_STATE_HOME;
  try {
    delete process.env.XDG_STATE_HOME;
    const base = join(homedir(), ".local", "state");
    assert.equal(nvimEnvironment().XDG_STATE_HOME, base);
    assert.equal(stateDir(), join(base, dataName()));
  } finally {
    if (previous === undefined) delete process.env.XDG_STATE_HOME;
    else process.env.XDG_STATE_HOME = previous;
  }
});

test("default bases stay under the home dir on Linux, macOS and Windows", () => {
  const keys = ["XDG_CONFIG_HOME", "XDG_DATA_HOME", "XDG_STATE_HOME", "XDG_BIN_HOME"];
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  try {
    for (const key of keys) delete process.env[key];
    assert.equal(configBase(), join(homedir(), ".config"));
    assert.equal(configDir(), join(configBase(), "nazovim"));
    assert.equal(dataBase(), join(homedir(), ".local", "share"));
    assert.equal(stateBase(), join(homedir(), ".local", "state"));
    assert.equal(binDir(), join(homedir(), ".local", "bin"));
    assert.equal(dataDir(), join(dataBase(), dataName()));
    assert.equal(stateDir(), join(stateBase(), dataName()));
  } finally {
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
});

if (isWindows) {
  test("PATHEXT entries are normalised and deduplicated by the filesystem", () => {
    const previous = process.env.PATHEXT;
    try {
      process.env.PATHEXT = '"EXE"; .CMD ;;.BAT';
      assert.deepEqual(executableExtensions(), [".EXE", ".CMD", ".BAT"]);
    } finally {
      if (previous === undefined) delete process.env.PATHEXT;
      else process.env.PATHEXT = previous;
    }
  });

  test("data dirs carry the -data suffix Neovim uses on Windows", () => {
    assert.equal(dataName(), "nazovim-data");
    assert.equal(dataName("foo"), "foo-data");
  });

  test("finds nvim.exe without POSIX executable bits", () => {
    const root = mkdtempSync(join(tmpdir(), "nazovim-find-"));
    const previousPath = process.env.PATH;
    const previousPathExt = process.env.PATHEXT;
    try {
      const bin = join(root, "bin");
      mkdirSync(bin);
      writeFileSync(join(bin, "nvim.exe"), "fake");
      process.env.PATHEXT = "EXE;CMD";
      process.env.PATH = bin;

      // PATHEXT is upper-case; Windows paths are case-insensitive but the
      // strings are not, so compare the resolved path case-insensitively.
      assert.equal(findExecutable("nvim")?.toLowerCase(), join(bin, "nvim.exe").toLowerCase());
      assert.equal(findExecutable(join(bin, "nvim"))?.toLowerCase(), join(bin, "nvim.exe").toLowerCase());
      assert.equal(findExecutable("missing"), null);
    } finally {
      if (previousPath === undefined) delete process.env.PATH;
      else process.env.PATH = previousPath;
      if (previousPathExt === undefined) delete process.env.PATHEXT;
      else process.env.PATHEXT = previousPathExt;
      rmSync(root, { recursive: true, force: true });
    }
  });

  test("resolves quoted PATH entries and quoted NAZOVIM_NVIM values", () => {
    const root = mkdtempSync(join(tmpdir(), "nazovim-quoted-"));
    const previousPath = process.env.PATH;
    const previousPathExt = process.env.PATHEXT;
    try {
      const bin = join(root, "Program Files", "Neovim", "bin");
      mkdirSync(bin, { recursive: true });
      writeFileSync(join(bin, "nvim.exe"), "fake");
      process.env.PATHEXT = "EXE";
      process.env.PATH = `"${bin}";${previousPath ?? ""}`;

      const expected = join(bin, "nvim.exe").toLowerCase();
      assert.equal(findExecutable("nvim")?.toLowerCase(), expected);
      assert.equal(findExecutable(`"${join(bin, "nvim")}"`)?.toLowerCase(), expected);
      assert.equal(findExecutable(`"${join(bin, "nvim.exe")}"`)?.toLowerCase(), expected);
    } finally {
      if (previousPath === undefined) delete process.env.PATH;
      else process.env.PATH = previousPath;
      if (previousPathExt === undefined) delete process.env.PATHEXT;
      else process.env.PATHEXT = previousPathExt;
      rmSync(root, { recursive: true, force: true });
    }
  });
} else {
  test("POSIX paths and PATHEXT fallback stay unchanged", () => {
    assert.equal(dataName(), "nazovim");
    assert.deepEqual(executableExtensions(), [""]);
    assert.equal(needsShell("nvim.cmd"), false);
    assert.equal(cleanEnvPath('  "my nvim"  '), '  "my nvim"  ');
  });

  test("finds nvim on PATH only when the execute bit is set", () => {
    const root = mkdtempSync(join(tmpdir(), "nazovim-posix-find-"));
    const previousPath = process.env.PATH;
    try {
      const bin = join(root, "bin");
      const nvim = join(bin, "nvim");
      mkdirSync(bin);
      writeFileSync(nvim, "#!/bin/sh\n", { mode: 0o644 });
      process.env.PATH = bin;

      assert.equal(findExecutable("nvim"), null);
      chmodSync(nvim, 0o755);
      assert.equal(findExecutable("nvim"), nvim);
      assert.equal(findExecutable(nvim), nvim);
      assert.equal(findExecutable("missing"), null);
    } finally {
      if (previousPath === undefined) delete process.env.PATH;
      else process.env.PATH = previousPath;
      rmSync(root, { recursive: true, force: true });
    }
  });
}
