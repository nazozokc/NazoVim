# プラグイン管理

NazoVim は自作プラグインマネージャー `nazoplug` でプラグインを管理します。
バージョンは `apps/nvim/nazoplug-lock.json` に固定されています。

## `:NazoPlug` コマンド

| コマンド              | 動作                                   |
| --------------------- | -------------------------------------- |
| `:NazoPlug sync`      | lock に合わせて導入・復元              |
| `:NazoPlug install`   | 未導入プラグインを導入                 |
| `:NazoPlug update`    | 全プラグインを更新                     |
| `:NazoPlug check`     | 導入状態と lock の差分を確認           |
| `:NazoPlug status`    | 導入状態と lock の差分を表示           |
| `:NazoPlug restore`   | lock の commit に復元                  |
| `:NazoPlug clean`     | spec / lock から外れたプラグインを削除 |
| `:NazoPlug migrate`   | 既存 lazy.nvim データを移行            |
| `:NazoPlug build`     | build hook を実行                      |

設定は `apps/nvim/nazoplug-lock.json`、実行時データは
`stdpath("data")/site/pack/nazoplug/opt` と
`stdpath("data")/nazoplug-lock.json` です。

spec は lazy.nvim 互換で、`tag` / `pin` / `cond` / 関数形式の `enabled` に対応します。
`NAZOVIM_PLUGIN_MANAGER=lazy` を指定すると lazy.nvim にフォールバックします。

## カテゴリ

プラグイン設定は `apps/nvim/lua/plugins/` 以下にカテゴリ別に配置されています。

| カテゴリ            | 主なプラグイン                              |
| ------------------- | ------------------------------------------- |
| LSP / 補完          | nvim-lspconfig, nvim-cmp, Lspsaga           |
| Fuzzy Finder        | snacks.nvim, telescope.nvim, neo-tree.nvim  |
| UI                  | kanagawa.nvim, lualine.nvim, noice.nvim     |
| Git                 | gitsigns.nvim, diffview.nvim, lazygit.nvim  |
| エディタ機能        | nvim-treesitter, flash.nvim, mini.ai        |
| AI                  | avante.nvim, claudecode.nvim, opencode.nvim |
| デバッグ / テスト   | nvim-dap, neotest, nvim-coverage            |

## ヘッドレステスト

リポジトリを Clone した環境では、次のコマンドで nazoplug を検証できます。

```bash
for t in spec install loader commands init lock; do
  nvim --headless -u apps/nazoplug/tests/minimal_init.lua \
    -l apps/nazoplug/tests/${t}_test.lua
done
```
