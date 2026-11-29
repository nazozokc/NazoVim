# トラブルシューティング

## :LspInfo に filetype の WARNING が出る

`typescript-tools.nvim` が `javascript.jsx` / `typescript.tsx` を
認識できない旨の警告を表示することがあります。
プラグイン内部の filetype 登録に起因するため、NazoVim 側での修正はできません。

- upstream: [typescript-tools.nvim](https://github.com/pmizio/typescript-tools.nvim)

## プラグインが読み込まれない

lock ファイルと導入状態を比較して、差分を確認します。

```vim
:NazoPlug check
:NazoPlug status
```

差分がある場合は lock に合わせて復元します。

```vim
:NazoPlug sync
```

## Nix なしで Clone した環境を確認する

CI は Nix 環境で実行されるため、Nix なしの Clone インストールは自動テストされていません。
問題が出る場合は、手動で起動確認をしてください。

```bash
nvim --headless +q
```

## 設定を完全に消したい

```bash
nix run github:NazoVim-org/NazoVim -- remove
npx nazovim remove
```

削除対象の詳細は[インストール](/guide/getting-started#設定の削除)を参照してください。
