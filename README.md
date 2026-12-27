<div align="center">

# Monami Jerome — Portfolio

**A fast, accessible, six-language developer portfolio. No frontend framework.**

[Live site](https://monamijer.github.io/portfolio/) · [Projects](https://monamijer.github.io/portfolio/projects/) · [Report an issue](https://github.com/monamijer/portfolio/issues)

![Last commit](https://img.shields.io/github/last-commit/monamijer/portfolio?style=flat-square)
![License](https://img.shields.io/github/license/monamijer/portfolio?style=flat-square)
![Deploy](https://img.shields.io/github/deployments/monamijer/portfolio/github-pages?style=flat-square&label=deploy)

</div>

---

## Overview

The source of my personal site: projects, skills, study path, a case study of [Optimal](https://github.com/monamijer/optimal), and a downloadable CV. Vanilla JavaScript, semantic HTML and modular CSS, bundled with Vite and deployed to GitHub Pages. There are no runtime npm dependencies.

## Highlights

- **Clean URLs without a server.** A History API router (`/about/`, `/projects/`) plus a build-time prerender that emits one static HTML file per route, a `404.html` and `sitemap.xml`.
- **Accessibility first.** WCAG 2.1 AA contrast, skip link, visible focus, focus moved to the content on navigation, `prefers-reduced-motion` support. Audited with axe-core.
- **Six languages.** English, French, Swahili, Spanish, German and Lingala, with English fallback.
- **SEO and sharing.** Per-route title, description and canonical URL, JSON-LD, Open Graph and Twitter cards.
- **Generated CV.** English and French PDFs built at deploy time by `scripts/cv.mjs`.
- **Installable.** Web manifest, service worker, light and dark themes, reader mode.
- **Privacy-minded newsletter.** Brevo hosted form with consent checkbox, honeypot and a privacy notice page.

## Stack

JavaScript (ES modules) · HTML5 · CSS3 · Vite 5 · Node scripts (prerender, CV) · ESLint · Prettier · GitHub Actions → GitHub Pages

## Quick start

Requires Node.js 20 or later.

```bash
git clone https://github.com/monamijer/portfolio.git
cd portfolio
npm ci
npm run dev    # http://localhost:5173/portfolio/
```

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Development server                                |
| `npm run build`   | Production build + prerender + CV PDFs in `dist/` |
| `npm run preview` | Serve the production build locally                |
| `npm run lint`    | ESLint on `js/`                                   |
| `npm run format`  | Prettier (rewrites files, review the diff)        |

## Structure

```text
.github/workflows/   Build and deploy to GitHub Pages
css/style.css        Design tokens and styles
js/                  Router, views, data, i18n, newsletter, case studies, CV content
public/              Icons, manifest, service worker, robots.txt
scripts/             prerender.mjs (routes, 404, sitemap) and cv.mjs (PDF CV)
eslint.config.mjs    ESLint 9 flat config
index.html           Entry point
```

## Deployment

Deployments are manual: **Actions → Build and deploy to GitHub Pages → Run workflow** on `main`. Pushes and merges do not deploy, and pull requests only run the build. The CV carries the build date, so run the workflow again to refresh it.

## Use it as a template

Fork it under the MIT license, then replace the personal content: `js/content/data.js`, `js/content/cv-content.js`, `js/content/case-studies.js`, the translations (`js/i18n/locales/`), the images in `public/` and the metadata in `index.html` and `js/core/routes-meta.js`.

## Community

[Contributing](CONTRIBUTING.txt) · [Code of Conduct](CODE_OF_CONDUCT.txt) · [Security Policy](SECURITY.md) · [MIT License](https://img.shields.io/github/license/monamijer/portfolio?style=flat-square)

---

## 📊 GitHub Statistics

<div align="center">

### Repository Overview

![GitHub Stats](https://github-readme-stats.vercel.app/api?username=monamijer&show_icons=true&hide_border=true&theme=transparent&rank_icon=github)

### Most Used Languages

![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=monamijer&layout=compact&hide_border=true&theme=transparent)

### Contribution Activity

![GitHub Streak](https://streak-stats.demolab.com?user=monamijer&hide_border=true&theme=transparent)

</div>
