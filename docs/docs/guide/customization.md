# カスタマイズ

`lua/plugins/` 以下に Lua ファイルを追加するだけで、設定が自動で読み込まれます。

::: warning
カスタマイズは **Clone でインストールした場合のみ** 有効です。
`nix run` / `npx nazovim` は隔離された設定を使うため、直接編集できません。
:::

## プラグインを追加する

```lua
-- lua/plugins/my-config.lua
return {
  "folke/zen-mode.nvim",
  opts = {},
}
```

## 既存プラグインの設定を上書きする

同じように戻り値のテーブルを書くと、既存設定を上書きできます。

```lua
-- lua/plugins/my-kanagawa.lua
return {
  "rebelot/kanagawa.nvim",
  opts = { transparent = false },
}
```

## 設定をリロードする

編集中のバッファを source すると、変更を反映できます。

```vim
:source %
```
