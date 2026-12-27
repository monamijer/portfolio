<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=0:0f172a,100:334155&text=Monami%20Jerome&fontColor=ffffff&fontSize=42&fontAlignY=38&desc=Frontend%20Developer%20%7C%20Building%20for%20the%20web&descAlignY=60&descSize=16" alt="Monami Jerome — Frontend Developer" width="100%" />

[**Portfolio**](https://monamijer.github.io/portfolio/) · [Projects](https://monamijer.github.io/portfolio/projects/) · [GitHub](https://github.com/monamijer) · [Contact / Issues](https://github.com/monamijer/portfolio/issues)

![Last commit](https://img.shields.io/github/last-commit/monamijer/portfolio?style=flat-square&label=updated)
![License](https://img.shields.io/github/license/monamijer/portfolio?style=flat-square)
![Deploy](https://img.shields.io/github/deployments/monamijer/portfolio/github-pages?style=flat-square&label=pages)

</div>

## About

The source code for my personal portfolio: a place for my projects, skills, learning journey, and CV. Built with **vanilla JavaScript, semantic HTML, and modular CSS**—powered by Vite, with no runtime npm dependencies.

## What’s inside

- 🌍 **Six languages:** English, French, Swahili, Spanish, German, and Lingala.
- ♿ **Accessibility:** WCAG 2.1 AA-minded design, keyboard support, visible focus, and reduced-motion support.
- ⚡ **Static routes:** History API navigation with build-time prerendering.
- 🔎 **SEO-ready:** Per-route metadata, canonical URLs, JSON-LD, and social cards.
- 📄 **CV PDFs:** English and French versions generated during the build.
- 📱 **PWA features:** Web manifest, service worker, themes, and reader mode.

## Built with

<div align="center">
  <img src="https://skillicons.dev/icons?i=js,html,css,vite,nodejs,git,github&theme=light" alt="JavaScript, HTML, CSS, Vite, Node.js, Git, and GitHub" />
</div>

## Run locally

Requires **Node.js 20+**.

```bash
git clone https://github.com/monamijer/portfolio.git
cd portfolio
npm ci
npm run dev
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local server |
| `npm run build` | Build, prerender routes, and generate CV PDFs |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format files with Prettier |

## Project structure

```text
.github/workflows/   GitHub Actions
css/                 Styles and design tokens
js/                  Router, views, content, translations, and features
public/              Icons, manifest, service worker, and static assets
scripts/             Route prerendering and CV generation
index.html           App entry point
```

## Deployment

The site deploys to GitHub Pages when I manually run **Actions → Build and deploy to GitHub Pages** on `main`. Pull requests run the build without publishing. Run deployment again to refresh the CV build date.

## Make it your own

Fork the repository, then update the content in `js/content/`, translations in `js/i18n/locales/`, assets in `public/`, and site metadata in `index.html` and `js/core/routes-meta.js`.

## GitHub activity

<div align="center">

<img src="https://github-readme-stats.vercel.app/api?username=monamijer&show_icons=true&hide_border=true&theme=transparent&rank_icon=github" alt="GitHub stats" height="165" />
<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=monamijer&layout=compact&hide_border=true&theme=transparent" alt="Most used languages" height="165" />

<img src="https://streak-stats.demolab.com?user=monamijer&hide_border=true&theme=transparent" alt="GitHub contribution streak" />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/monamijer/portfolio/output/github-contribution-grid-snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/monamijer/portfolio/output/github-contribution-grid-snake.svg" />
  <img alt="Animated GitHub contribution graph" src="https://raw.githubusercontent.com/monamijer/portfolio/output/github-contribution-grid-snake.svg" />
</picture>

</div>

## Community

[Contributing](.github/CONTRIBUTING) · [Code of Conduct](.github/CODE_OF_CONDUCT) · [Security](.github/SECURITY) · [Accessibility](.github/ACCESSIBILITY) · [MIT License](LICENSE)
