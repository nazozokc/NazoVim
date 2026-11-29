---
layout: home

hero:
  name: NazoVim
  text: CLI から抜け出さない Neovim
  tagline: 軽量・高速・充実。設定を汚さずに、すぐ使える環境を。
  actions:
    - theme: brand
      text: はじめる
      link: /guide/getting-started
    - theme: alt
      text: GitHub で見る
      link: https://github.com/NazoVim-org/NazoVim

features:
  - icon: ⚡
    title: 高速起動
    details: 自作プラグインマネージャー nazoplug の遅延ロードで、起動を邪魔しません。
  - icon: 🧩
    title: LSP 完備
    details: TypeScript / Lua / Ruby / Nix / C など、日々の開発に必要な言語をカバー。
  - icon: 🎨
    title: kanagawa
    details: kanagawa-dragon と透明背景で、ターミナルと一体化した見た目に。
  - icon: 📦
    title: Nix / npm
    details: nix run と npx nazovim で、隔離された環境を一発で起動。
  - icon: 🤖
    title: AI 統合
    details: Claude Code と opencode の両方に対応。CLI の流れをそのまま維持。
  - icon: 🐛
    title: デバッグ / テスト
    details: DAP と neotest を最小構成で内包。編集から検証までエディタ内で。
---

<!-- markdownlint-disable MD041 -->

## NazoVim について

**NazoVim** は、CLI・TUI 中心のワークフローに特化した Neovim ディストリビューションです。
Nix flake と npm パッケージとして配布しているため、
`nix run` または `npx nazovim` 一発で隔離された状態から起動できます。

既存の Neovim 設定は `~/.config/nazovim` に隔離されるため、上書きされません。

## 次のステップ

- [インストール](/guide/getting-started) — 3 つの導入方法と必要なもの
- [キーマップ](/guide/keymaps) — よく使うキー一覧
- [プラグイン管理](/guide/plugin-management) — `:NazoPlug` コマンドの使い方
- [カスタマイズ](/guide/customization) — 自分の設定を追加する
