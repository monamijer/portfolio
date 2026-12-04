# Security Policy

## Supported versions

Only the latest commit on `main` and the site deployed from it, <https://monamijer.github.io/portfolio/>, receive security fixes. Older commits and forks are not supported.

## Reporting a vulnerability

Do not open a public issue for a security problem.

Send an email to **monamijer2005@gmail.com** with the subject `[Security] portfolio` and include:

1. A description of the problem and its impact.
2. Steps to reproduce, or a proof of concept.
3. The affected file, route, or browser.

Please do not include real personal data in your report.

## What to expect

This is a one-person project, so these targets are best effort:

- Acknowledgement within 7 days.
- A first assessment within 14 days.
- A fix or a clear status update within 30 days for confirmed issues.

Confirmed reports are fixed on `main`, then the site is redeployed manually. I will credit you in the fix commit if you want, and I do not run a bug bounty.

## Scope

This repository is a static site. It has no server-side code and no database. It is built with Vite and deployed to GitHub Pages by a GitHub Actions workflow.

In scope:

- Cross-site scripting or injection in `js/`, including content built from translations or route data.
- The service worker (`public/sw.js`) serving stale or wrong content.
- The handling of the newsletter and contact forms in this repository.
- Secrets or private data committed to the repository or its history.
- Unsafe permissions or supply-chain risks in `.github/workflows/` and `package.json`.

Out of scope:

- Vulnerabilities in third-party services: Brevo (newsletter), FormSubmit (contact form), GitHub Pages, and the statistics images in the README. Report those to the vendor.
- HTTP security headers that GitHub Pages does not let the repository configure.
- Volume attacks, form spam, and social engineering.
- Automated scanner output without a working proof of concept.

## Safe harbor

If you act in good faith, avoid harming other people's data or the availability of the site, and give me a reasonable time to respond before disclosing, I will not take legal action against you.
