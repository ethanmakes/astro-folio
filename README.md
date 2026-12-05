**English** | [简体中文](./README.zh-CN.md)

<div align="center">

<img src="./public/logo.svg" alt="Folio logo" width="88" />

# Folio

A clean, fast blog theme for Astro — rebuilt from [astro-gyoza](https://github.com/lxchapu/astro-gyoza) on the latest stack.

[![release](https://img.shields.io/github/v/release/ethanmakes/astro-folio)](https://github.com/ethanmakes/astro-folio/releases)
[![license](https://img.shields.io/github/license/ethanmakes/astro-folio)](./LICENSE)
![astro version](https://img.shields.io/badge/astro-7.4-red)
![node version](https://img.shields.io/badge/node-%3E%3D22.12-green)

[Live Demo](https://ethanmakes.github.io/astro-folio/) · [User Guide](https://ethanmakes.github.io/astro-folio/posts/guide/)

</div>

Folio is a thorough rebuild of astro-gyoza: the stack moves to Astro 7 + Tailwind CSS 4 with React removed entirely, and the visuals are redesigned — a full-width header bar, an editorial masthead, a single slate accent color, and a brand-new search panel. All of the original theme's small touches are kept.

| Light | Dark |
| :--: | :--: |
| ![Home · Light](docs/screenshots/home-light.png) | ![Home · Dark](docs/screenshots/home-dark.png) |

## 🎉 Features

- ✅ SEO-friendly, with canonical URLs and OpenGraph metadata
- ✅ Sitemap support
- ✅ RSS feed
- ✅ Dark mode
- ✅ Grayscale on memorial days
- ✅ Clean, simple color scheme
- ✅ Syntax highlighting
- ✅ Reading progress bar on post pages (tracks scrolling at the bottom edge of the header)
- ✅ One-click code copy (button label `copy` / `copied`, always visible on touch devices)
- ✅ Image lightbox for post images (click to zoom, with arrow and keyboard navigation)
- ✅ Post series: organize posts with `series` / `seriesOrder` frontmatter and get a series index at the end of each post
- ✅ Search panel: a centered dialog that follows the site palette and dark mode, with ↑↓ selection, Enter to open, and a Ctrl/⌘+K shortcut (pagefind)
- ✅ Comments powered by [giscus](https://giscus.app): zero-backend — comments live in your repo's GitHub Discussions, with a bundled Folio-palette theme that follows dark/light mode instantly (pure CSS, no reload)
- ✅ Single-point deploy URL: set `site.url` in `src/config.json` only — origin and subpath are split automatically at build time
- ✅ Pure Astro + vanilla JS, no React runtime; full TypeScript types (astro check passes with zero errors)
- ✅ Lighthouse scores: Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100 on desktop and mobile ([run PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fethanmakes.github.io%2Fastro-folio%2F))

## 🔧 Tech Stack

- [Astro](https://astro.build/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Pagefind](https://pagefind.app/)

## 🚀 Quick Start

```bash
git clone https://github.com/ethanmakes/astro-folio.git
cd astro-folio
pnpm i
pnpm dev
```

Site configuration lives in `src/config.json`. Start by setting `site.url` to your site's address — origin and subpath both go in this one place and are split automatically at build time. Posts live in `src/content/posts/`; frontmatter fields: `title`, `date`, `lastMod`, `summary`, `cover`, `category`, `tags`, `series`, `seriesOrder`, `comments`, `draft`, `sticky`.

Theme language is `site.lang` in the same file: `'en'` (default) or `'zh-CN'`. It switches the theme's fixed copy (navigation, search, post meta, archive, 404, footer), dates, relative time, and the giscus comment language. Your own content — posts, menu names, site title/bio — is untouched. The fallback name for posts without a category follows the language (`Uncategorized` / `未分类`); override it with `content.uncategorized`.

## 📦 Deployment

A GitHub Pages workflow ships with the repo: set `site.url` in `src/config.json` to your Pages address, set the Pages Source to GitHub Actions under Settings → Pages, and every push to `main` will build and publish automatically. Vercel / Netlify and similar platforms work too: build command `pnpm build`, output directory `dist`.

## 💬 Comments

Comments are powered by [giscus](https://giscus.app) — no backend, no database: every comment is a GitHub Discussion in your own repository. To turn them on:

1. Enable **Discussions** in your repository settings and create a category for comments (an announcement category works well).
2. Install the [giscus app](https://github.com/apps/giscus) on the repository.
3. Open [giscus.app](https://giscus.app), enter your repository, and copy the `repo`, `repoId`, `category` and `categoryId` values it gives you into the `comments` block of `src/config.json`, then set `comments.enable` to `true`.

```json
"comments": {
  "enable": true,
  "giscus": {
    "repo": "you/your-repo",
    "repoId": "...",
    "category": "Comments",
    "categoryId": "..."
  }
}
```

Per-post control stays in frontmatter: `comments: false` hides the section on that post. The widget ships with a custom theme (`public/giscus/folio-auto.css`) recolored to the Folio palette; it follows the site's dark/light mode through the CSS `color-scheme` mechanism, so toggling the site theme recolors the widget in place — no reload, no flash.

## 🚀 Project Structure

```text
├── public/
├── src/
│   ├── components/
│   ├── content/
│   ├── layouts/
│   ├── pages/
│   ├── plugins/
│   ├── scripts/
│   ├── styles/
│   ├── utils/
│   └── config.json
├── astro.config.js
├── README.md
├── package.json
└── tsconfig.json
```

## 🧞 Commands

| Command        | Action                                       |
| :------------- | :------------------------------------------- |
| `pnpm i`       | Installs dependencies                        |
| `pnpm dev`     | Starts local dev server at `localhost:4321`  |
| `pnpm build`   | Build your production site to `./dist/` (includes astro check and the pagefind index) |
| `pnpm preview` | Preview your build locally, before deploying |
| `pnpm new-post` | Create a new post                           |

## 🔄 Differences from Upstream

- **Astro 4 → 7**, with content collections migrated to the Content Layer API (glob loader)
- **React removed entirely**: react / framer-motion / jotai / Radix are all gone — all 33 components were rewritten one by one as Astro components plus vanilla scripts and CSS, drastically reducing client-side JS
- **Tailwind CSS v3 → v4** (@tailwindcss/vite plugin, CSS-first configuration)
- Page transitions now use Astro's built-in View Transitions (@swup/astro removed)
- Toast is now a small hand-written implementation (react-toastify removed)
- The share QR code is generated statically at build time (qrcode.react removed)
- Waline comments removed (it requires a separately deployed server, which conflicts with the pure-static approach); comments are now provided by giscus instead — zero-backend, keeping the same `comments` frontmatter field (see 💬 Comments above)
- `category` is now a first-class frontmatter field alongside `tags` (defaults to "Uncategorized" when omitted)

All of the original small features are kept: memorial-day grayscale, the 404 flashlight, the site running-days counter, total word count, archive year/today progress, stale-post notice, relative timestamps, pagefind full-text search, and dark mode.

## 🙏 Acknowledgements

Forked from [astro-gyoza](https://github.com/lxchapu/astro-gyoza) by [lxchapu](https://github.com/lxchapu); the design and original implementation belong to the original author, with thanks.

This theme was rebuilt and redesigned by Ethan together with Muse, his AI partner.

## 📄 License

[MIT](./LICENSE) — same as the upstream project. The original project's copyright belongs to lxchapu; see the LICENSE file for details.
