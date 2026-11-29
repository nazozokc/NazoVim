# Nix 連携

NazoVim は Nix flake として完全に管理されています。
設定は `flake.nix`、パッケージ定義は `packages/nix/` にあります。

## よく使うコマンド

```bash
# 隔離起動（既存の設定を汚さない）
nix run github:NazoVim-org/NazoVim

# LSP / formatter 完備の開発シェル
nix develop github:NazoVim-org/NazoVim

# 設定ファイルだけビルド
nix build github:NazoVim-org/NazoVim#config

# nvim 本体を含むパッケージをビルド
nix build github:NazoVim-org/NazoVim
```

対応プラットフォーム:

- `x86_64-linux`
- `aarch64-linux`
- `aarch64-darwin`

## 開発シェル

`nix develop` では `NVIM_APPNAME=nazovim` が自動で設定されます。
LSP (`lua-language-server`, `nixd`, `typescript-language-server`) と
formatter (`stylua`, `nixfmt-rfc-style`, `prettier`) が揃うため、
リポジトリをそのまま開発環境として使えます。

初回起動時に設定が `~/.config/nazovim` へコピーされます。
