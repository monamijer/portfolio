# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [2.2.0] - 2026-12-12

### Changed
- The preloader follows the real page load (500 ms minimum, 3 s maximum) instead of random steps, and is skipped for the rest of the session and for visitors who prefer reduced motion.

### Fixed
- Contact form: names with accents (such as Jérôme) are accepted.
- Contact form: validation messages are translated (en, fr, es, de, sw, ln) and rewritten when the language changes. The Swahili and Lingala wording is provisional and awaits a native read.
- Contact form: fields expose `aria-invalid` and `aria-describedby`, and the sent/failed message is announced to screen readers. A hidden honeypot field reduces spam.
- Without JavaScript, the preloader no longer covers the page.
- Service worker: a failed response (404 or 500) is no longer cached and replayed offline.

### Removed
- An unused `wireContactForm()` function and an unreachable `formsubmit.co` check in the service worker.

## [2.1.0] - 2026-12-11

First tagged release. It covers everything since the repository started.

### Added
- Update banner: when a new version of the site is ready, visitors choose when to reload (en, fr, es, de, sw, ln). The service worker no longer activates itself, and the site checks for updates on tab focus and hourly.
- Static site built with Vite and a History API router with clean URLs and one prerendered page per route.
- Case study pages, including the Optimal project, and skills shown as levels linked to projects.
- Journey section, and a downloadable CV (EN/FR) generated at build time.
- Newsletter signup with Brevo and a privacy notice.
- Installable PWA with offline support (manifest, service worker, icons).
- Languages: English, French, Swahili, Spanish, German and Lingala.

### Changed
- Android icon: the logo is transparent and the maskable icon uses a neutral background instead of orange.
- Deployments are manual (workflow dispatch) so the deployment count stays meaningful.

### Fixed
- No horizontal scroll on small screens (320px): project cards, the French "All projects" button and the German contact heading.
- A relative favicon link returned a 404 on sub-pages; it is removed.
- Link previews (Open Graph and X cards) use the real share image instead of the favicon.
- The build failed because the prerender step required a trailing slash on void tags after the HTML validation pass.
- Blocking issues in the first Vite deployment.

### Security
- The private vault was removed from the public repository.

### Accessibility, performance and SEO
- WCAG AA contrast, accessible names, headings, focus and reduced motion.
- Share image, WebP thumbnails and no layout shift.
- HTML checked with the W3C validator; manifest with id and valid categories.

### Documentation and tooling
- README, code of conduct, contributing guide and security policy.
- ESLint 9 flat configuration.
