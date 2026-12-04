# Contributing

Thanks for taking the time to look at this project. This is a personal portfolio, so the scope of contributions is narrow. Read this page first to avoid wasted effort.

By participating you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md). For security problems, follow [SECURITY.md](SECURITY.md) instead of opening an issue.

## What is welcome

- Bug reports: broken layout, broken links, wrong behavior in a specific browser.
- Accessibility problems: keyboard traps, low contrast, missing labels, focus issues.
- Translation fixes in Swahili, Lingala, Spanish, German, or French.
- Performance, build, or tooling improvements with a clear measurable benefit.

## What is not accepted

- Changes to personal content: bio, projects, skills, photo, CV text, or case studies.
- Redesigns, new frameworks, or new runtime dependencies. Open an issue first if you think one is justified.
- Large refactors without a prior discussion.

## Report a bug

Open an [issue](https://github.com/monamijer/portfolio/issues/new) with:

1. The page URL and the language selected.
2. What you expected and what happened.
3. Your browser, operating system, and device.
4. A screenshot if the problem is visual.

## Set up the project

Requires Node.js 20 or later.

```bash
git clone https://github.com/<your-username>/portfolio.git
cd portfolio
npm ci
npm run dev    # http://localhost:5173/portfolio/
```

The site is served under the `/portfolio/` base path. Use the helpers in `js/paths.js` for URLs and assets instead of hard-coded absolute paths.

## Make a change

1. Fork the repository and create a branch from `main`, for example `fix/focus-ring-contact`.
2. Keep the change small and focused on one problem.
3. Follow the existing style: vanilla JavaScript with ES modules, no framework.
4. For text, add the key to **every** language object in `js/i18n.js`. English is the fallback.
5. For interface changes, check keyboard navigation, contrast, and the light and dark themes.
6. Do not reformat files you did not change. Prettier is not applied consistently across the code base, so unrelated whitespace changes make the review harder.

## Check before you open a pull request

```bash
npm run lint     # ESLint on js/
npm run build    # production build, prerender, CV PDFs
npm run preview  # open the result and test the affected pages
```

The pull request workflow runs `npm run build`. A pull request that does not build will not be reviewed.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): summary` in the imperative mood, for example `fix(i18n): correct Swahili label on the contact form`. Common types are `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `build`, `ci`, and `chore`.

## Open a pull request

- Target the `main` branch.
- Explain what changed and why. Link the related issue.
- Add before and after screenshots for visual changes.
- Be ready to adjust the change. Reviews are done by one person, so allow a few days.

The maintainer deploys the site manually after merging. A merged pull request does not publish immediately.

## Use this project as a template

You may fork it to build your own site under the [MIT license](LICENSE). Please replace the personal content before publishing: `js/data.js`, `js/cv-content.js`, `js/case-studies.js`, the translations, the images in `public/`, and the metadata in `index.html` and `js/routes-meta.js`.
