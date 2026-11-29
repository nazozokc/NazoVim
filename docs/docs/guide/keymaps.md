# キーマップ

`<Leader>` は `Space` です。

## 基本

| キー                | 動作                                |
| ------------------- | ----------------------------------- |
| `<Leader><Leader>`  | ファイル検索 (snacks Picker)        |
| `<Leader>/`         | Live Grep                           |
| `<Leader>b`         | バッファ一覧                        |
| `<Leader>r`         | 最近使ったファイル                  |
| `<Leader>h`         | 検索ハイライト解除                  |
| `<Leader>z`         | Zen mode                            |
| `<Leader>n`         | Neo-tree ファイルエクスプローラー   |
| `<Leader>t`         | フローティングターミナル            |
| `<Leader>f`         | フォーマット                        |
| `<Leader>e`         | 診断一覧 (Trouble)                  |
| `<Leader>so`        | シンボルアウトライン (Aerial)       |
| `<Leader>;`         | Dropbar シンボル選択                |

## LSP

| キー         | 動作                       |
| ------------ | -------------------------- |
| `K`          | ホバー                     |
| `gd`         | 定義へ移動 (Lspsaga)       |
| `ga`         | コードアクション (Lspsaga) |
| `<Leader>ca` | コードアクション (preview) |
| `<Leader>ld` | 定義へ移動 (vim.lsp)       |
| `<Leader>gr` | 参照一覧                   |
| `<Leader>oi` | Import 整理 (TS)           |
| `<Leader>ru` | 未使用削除 (TS)            |

## Treesitter Textobjects

| キー         | 動作                      |
| ------------ | ------------------------- |
| `af` / `if`  | outer / inner 関数        |
| `ac` / `ic`  | outer / inner クラス      |
| `aa` / `ia`  | outer / inner 引数        |
| `ai` / `ii`  | outer / inner 条件分岐    |
| `al` / `il`  | outer / inner ループ      |
| `ab` / `ib`  | outer / inner ブロック    |
| `]f` / `[f`  | 次 / 前の関数へジャンプ   |
| `]c` / `[c`  | 次 / 前のクラスへジャンプ |
| `]a` / `[a`  | 次 / 前の引数へジャンプ   |
| `<Leader>sn` | 次の引数と swap           |
| `<Leader>sp` | 前の引数と swap           |

## Git

| キー         | 動作            |
| ------------ | --------------- |
| `<Leader>gd` | DiffviewOpen    |
| `<Leader>gh` | ファイル履歴    |
| `<Leader>gH` | ブランチ履歴    |
| `<Leader>gc` | Diffview Close  |
| `<Leader>gp` | Hunk プレビュー |
| `<Leader>gt` | Blame toggle    |

## セッション

| キー         | 動作                   |
| ------------ | ---------------------- |
| `<Leader>qs` | セッション復元         |
| `<Leader>qS` | セッション選択         |
| `<Leader>ql` | 最後のセッションを復元 |
| `<Leader>qd` | セッション保存を停止   |

## AI

| キー         | 動作                   |
| ------------ | ---------------------- |
| `<Leader>aa` | Avante サイドバー表示  |
| `<Leader>at` | Avante サイドバー切替  |
| `<Leader>an` | 新規質問               |
| `<Leader>ae` | 選択ブロック編集       |
| `<Leader>ac` | Claude Code toggle     |
| `<Leader>af` | Claude Code focus      |
| `<Leader>ab` | 現在バッファを追加     |
| `<C-a>`      | opencode ask           |
| `<C-x>`      | opencode select action |
| `<C-.>`      | opencode toggle        |

## DAP

| キー         | 動作                 |
| ------------ | -------------------- |
| `<F5>`       | 実行 / 継続          |
| `<F10>`      | ステップオーバー     |
| `<F11>`      | ステップイン         |
| `<F12>`      | ステップアウト       |
| `<Leader>db` | ブレークポイント切替 |
| `<Leader>du` | DAP UI toggle        |

## テスト

| キー         | 動作                 |
| ------------ | -------------------- |
| `<leader>tr` | 最寄りのテスト実行   |
| `<leader>tR` | 全テスト実行         |
| `<leader>tf` | ファイルのテスト実行 |
| `<leader>to` | テスト出力 toggle    |

## ウィンドウ / バッファ

| キー              | 動作                      |
| ----------------- | ------------------------- |
| `<C-h/j/k/l>`     | ウィンドウ移動 (tmux対応) |
| `<C-PageDown/Up>` | バッファ切替              |
| `<C-t>`           | 新規バッファ              |
| `<C-q>`           | バッファを閉じる          |
