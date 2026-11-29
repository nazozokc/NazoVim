import { defineConfig } from 'vitepress'

const repo = 'https://github.com/NazoVim-org/NazoVim'

export default defineConfig({
  base: '/NazoVim/',
  lang: 'ja-JP',
  title: 'NazoVim',
  description:
    'CLI から抜け出さない、軽量で高速な Neovim ディストリビューション',
  lastUpdated: true,
  cleanUrls: true,

  themeConfig: {
    nav: [
      {
        text: 'ガイド',
        link: '/guide/getting-started',
        activeMatch: '/guide/',
      },
      { text: 'キーマップ', link: '/guide/keymaps' },
      { text: 'プラグイン', link: '/guide/plugins' },
      { text: 'GitHub', link: repo },
    ],

    sidebar: [
      {
        text: 'はじめに',
        items: [
          { text: 'インストール', link: '/guide/getting-started' },
          { text: 'キーマップ', link: '/guide/keymaps' },
        ],
      },
      {
        text: '運用',
        items: [
          { text: 'プラグイン一覧', link: '/guide/plugins' },
          { text: 'プラグイン管理', link: '/guide/plugin-management' },
          { text: 'カスタマイズ', link: '/guide/customization' },
          { text: 'Nix 連携', link: '/guide/nix' },
          { text: 'トラブルシューティング', link: '/guide/troubleshooting' },
        ],
      },
    ],

    search: { provider: 'local' },

    editLink: {
      pattern: `${repo}/edit/main/docs/docs/:path`,
      text: 'GitHub で編集',
    },

    socialLinks: [{ icon: 'github', link: repo }],

    footer: {
      message: 'MIT License',
      copyright: 'Copyright © 2026 nazozokc',
    },
  },
})
