# プラグイン一覧

NazoVim に同梱されるプラグインをカテゴリ別にまとめています。
バージョンは `apps/nvim/nazoplug-lock.json` で固定されています。

導入・更新コマンドは [プラグイン管理](/guide/plugin-management) を参照してください。

## LSP / 補完

| プラグイン                  | 用途                                  |
| --------------------------- | ------------------------------------- |
| nvim-lspconfig + mason      | LSP管理                               |
| typescript-tools.nvim       | TypeScript専用LSP（高速化設定済み）   |
| nvim-cmp                    | 補完エンジン                          |
| LuaSnip + denippet.vim      | スニペット（VSCode互換）              |
| lspsaga.nvim                | LSP UI拡張                            |
| actions-preview.nvim        | コードアクションプレビュー            |
| conform.nvim                | フォーマッター（stylua / prettier等） |
| nvim-lint                   | rubocop等の追加診断                   |
| fidget.nvim                 | LSPプログレス表示                     |
| tiny-inline-diagnostic.nvim | インライン診断                        |
| lazydev.nvim                | Lua/Neovim API の補完・型チェック強化 |

## Fuzzy Finder / ナビゲーション

| プラグイン     | 用途                                       |
| -------------- | ------------------------------------------ |
| snacks.nvim    | Picker / Dashboard / Zen / Words / Session |
| telescope.nvim | ファジーファインダー（サブ）               |
| neo-tree.nvim  | ツリー形式ファイルエクスプローラー         |
| yazi.nvim      | yaziファイルマネージャー統合               |
| dropbar.nvim   | Winbar / パンくずリスト                    |
| flash.nvim     | ジャンプ（`<CR>` でスマートジャンプ）      |
| aerial.nvim    | シンボルアウトライン                       |
| project.nvim   | プロジェクトルート自動検出                 |

## UI / 見た目

| プラグイン                      | 用途                               |
| ------------------------------- | ---------------------------------- |
| kanagawa.nvim                   | カラースキーム（dragon + 透明）    |
| lualine.nvim                    | ステータスライン                   |
| barbar.nvim                     | タブバー                           |
| noice.nvim                      | コマンドラインUI / 通知            |
| nvim-notify                     | 通知システム                       |
| nvim-scrollbar / satellite.nvim | スクロールバー                     |
| modes.nvim                      | モード別カーソル色変化             |
| nvim-illuminate                 | カーソル下シンボルのハイライト     |
| incline.nvim                    | フローティングファイル名           |
| todo-comments.nvim              | TODO/FIXME等のハイライト           |
| render-markdown.nvim            | Markdownのリッチレンダリング       |
| nvim-highlight-colors           | カラーコードのインラインプレビュー |

## Git

| プラグイン    | 用途                                  |
| ------------- | ------------------------------------- |
| gitsigns.nvim | Git差分サインカラム                   |
| diffview.nvim | 差分ビュー / ファイル履歴             |
| lazygit.nvim  | LazyGit統合                           |
| vim-fugitive  | Git操作                               |
| octo.nvim     | GitHub Issue / PR / Notification 操作 |

## エディタ機能

| プラグイン                   | 用途                                         |
| ---------------------------- | -------------------------------------------- |
| nvim-treesitter              | シンタックスハイライト / インデント          |
| nvim-treesitter-textobjects  | 関数・クラス・引数単位のテキストオブジェクト |
| nvim-autopairs               | 括弧自動補完                                 |
| mini.ai / surround / comment | テキストオブジェクト・Surround・コメント     |
| nvim-spider                  | CamelCase/snake_case対応 w/e/b               |
| substitute.nvim              | レジスタを使った置換                         |
| dial.nvim                    | `<C-a>/<C-x>` の拡張インクリメント           |
| which-key.nvim               | キーマップヘルプ                             |
| toggleterm.nvim              | フローティングターミナル                     |
| kulala.nvim                  | REST client (.http ファイル)                 |
| persistence.nvim             | セッション管理                               |

## AI統合

| プラグイン       | 用途                |
| ---------------- | ------------------- |
| claudecode.nvim  | Claude Code統合     |
| opencode.nvim    | opencode統合        |
| CopilotChat.nvim | GitHub Copilot Chat |
| copilot.lua      | GitHub Copilot補完  |

## デバッグ / テスト

| プラグイン                         | 用途                   |
| ---------------------------------- | ---------------------- |
| nvim-dap + nvim-dap-ui             | デバッガー             |
| nvim-dap-vscode-js                 | JS/TS デバッグアダプタ |
| neotest                            | テストランナー         |
| neotest-jest / vitest / playwright | テストアダプタ         |
| nvim-coverage                      | カバレッジ表示         |
