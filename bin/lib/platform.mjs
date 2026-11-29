// Platform-specific executable discovery and process handling.
import { statSync } from "node:fs";
import { delimiter, extname, join } from "node:path";

export const isWindows = process.platform === "win32";

/** Windows keeps stray quotes in PATH/PATHEXT/NAZOVIM_NVIM from batch files
 * and registry values; they make otherwise valid paths unresolvable. */
export function cleanEnvPath(value) {
  if (!value) return "";
  if (!isWindows) return value;
  const trimmed = value.trim();
  return trimmed.startsWith('"') && trimmed.endsWith('"')
    ? trimmed.slice(1, -1)
    : trimmed;
}

/** PATHEXT entries, normalised with a leading dot. */
export function executableExtensions() {
  if (!isWindows) return [""];
  return cleanEnvPath(process.env.PATHEXT ?? ".COM;.EXE;.BAT;.CMD")
    .split(";")
    .map(cleanEnvPath)
    .filter(Boolean)
    .map((entry) => (entry.startsWith(".") ? entry : `.${entry}`));
}

function isExecutable(stat) {
  // Windows mode bits do not describe executability: a real nvim.exe often
  // reports 0o666, so the POSIX bit check would hide every executable.
  return stat.isFile() && (isWindows || (stat.mode & 0o111) !== 0);
}

function existing(path) {
  try {
    return isExecutable(statSync(path)) ? path : null;
  } catch {
    return null;
  }
}

/** Resolve name against PATH, or treat it as an explicit path. */
export function findExecutable(name) {
  const executable = cleanEnvPath(name);
  if (!executable) return null;
  if (executable.includes("/") || executable.includes("\\")) {
    const candidates = isWindows && !extname(executable)
      ? executableExtensions().map((extension) => `${executable}${extension}`)
      : [executable];
    for (const candidate of candidates) {
      const found = existing(candidate);
      if (found) return found;
    }
    return null;
  }

  for (const dir of (process.env.PATH ?? "").split(delimiter)) {
    const base = cleanEnvPath(dir);
    if (!base) continue;
    for (const extension of executableExtensions()) {
      const found = existing(join(base, `${executable}${extension}`));
      if (found) return found;
    }
  }
  return null;
}

/** .cmd/.bat shims can only be spawned through cmd.exe on Windows. */
export function needsShell(command) {
  return isWindows && [".cmd", ".bat"].includes(extname(command).toLowerCase());
}

/** SIGHUP cannot be sent to a child process on Windows; Ctrl+Break uses
 * SIGBREAK instead of SIGINT there. */
export function forwardableSignals() {
  return isWindows
    ? ["SIGINT", "SIGTERM", "SIGBREAK"]
    : ["SIGINT", "SIGTERM", "SIGHUP"];
}
