# インストール

NazoVim は 3 つの方法で導入できます。既存の設定を汚さずに試すなら
`nix run` または `npx nazovim` がおすすめです。

## 必要なもの

| 必須                                    | バージョン              |
| --------------------------------------- | ----------------------- |
| OS                                      | Linux / macOS / Windows |
| Neovim                                  | 0.10+                   |
| Git                                     | 任意                    |
| [Nerd Font](https://www.nerdfonts.com/) | アイコン表示に必要      |

| 推奨             | 用途                                   |
| ---------------- | -------------------------------------- |
| Nix (flakes対応) | `nix run` / `nix develop` での隔離起動 |
| Node.js          | TypeScript LSP / prettier              |
| lazygit          | LazyGit 統合                           |
| yazi             | ファイルマネージャー統合               |
| ripgrep          | Grep 検索                              |
| fd               | ファイル検索                           |

`npx nazovim` を使う場合は Node.js 20+ が必要です。

## 方法 1: `nix run`

```bash
nix run github:NazoVim-org/NazoVim
```

設定は `~/.config/nazovim` に隔離して展開されます。
初回起動時に未導入のプラグインが自動でインストールされます。

## 方法 2: `npx nazovim`

```bash
npx nazovim
```

Linux / macOS / Windows で動作します。
`nvim` が PATH に必要です（Neovim 本体はインストール済みのものを使います）。
別の実行ファイルを使う場合は `NAZOVIM_NVIM=/path/to/nvim npx nazovim` を指定します。

```bash
npx nazovim --version    # ランチャーのバージョン
npx nazovim -- --version # Neovim に渡す
```

Nix 版と data ディレクトリ (`~/.local/share/nazovim`) を共有するため、
プラグインの再導入は不要です。

### Windows

Neovim 本体は別途インストールが必要です（例: `winget install Neovim.Neovim`）。

- PATH の `nvim.exe` を自動検出し、`PATHEXT` の `.exe` / `.cmd` / `.bat` に対応
- `NAZOVIM_NVIM="C:\Program Files\Neovim\bin\nvim.exe"` のように明示指定も可能
- 設定は `%USERPROFILE%\.config\nazovim`、プラグインは
  `%USERPROFILE%\.local\share\nazovim-data` に展開
- `XDG_CONFIG_HOME` / `XDG_DATA_HOME` / `XDG_STATE_HOME` / `XDG_BIN_HOME`
  を設定すると、その配下に切り替わる

## 方法 3: Clone

::: warning
既存の Neovim 設定を上書きします。バックアップを推奨します。
:::

```bash
# apps/nvim/ と apps/nazoplug/ だけをダウンロード
git clone --depth 1 --filter=blob:none --sparse \
  https://github.com/NazoVim-org/NazoVim.git ~/.config/nvim
cd ~/.config/nvim
git sparse-checkout set apps/nvim apps/nazoplug
mv apps/nvim/* .
mkdir -p lua
cp -r apps/nazoplug/lua/nazoplug lua/
rm -rf apps
nvim
```

初回起動後に `:NazoPlug install` を実行すると、未導入のプラグインをインストールできます。
既存の lazy.nvim 環境がある場合は `:NazoPlug migrate` でデータディレクトリを引き継げます。

## 設定の削除

Nix 版・npx 版のどちらからでも、NazoVim が管理するファイルを削除できます。

```bash
nix run github:NazoVim-org/NazoVim -- remove
npx nazovim remove
```

削除対象:

- `~/.config/nazovim` / `~/.local/share/nazovim` / `~/.local/state/nazovim`
- 旧 APPNAME の `~/.config/nvim-nazozokc` とそれに続く data / state
- `~/.local/bin/nazovim` と、NazoVim を指す `~/.local/bin/nvim` の symlink

Windows では data / state のディレクトリ名に `-data` が付きます。
Nix 版が作った config symlink は link だけを外し、link 先は残します。
