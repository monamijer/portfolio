import { routeHref } from "../paths.js";

/* ── Shared project card component ──────────────────────────── */
export function projectCard(
  { key, title, desc, tags, demo, repo, emoji, image, slug, status, categories = ["web"] },
  index,
  withReveal = false,
) {
  const projectKey = key;
  const thumb = image
    ? `<img src="${image}" alt="${title}" loading="lazy" decoding="async" width="900" height="427" />`
    : `<div class="project-thumb-placeholder">${emoji ?? "◆"}</div>`;

  const links = [
    slug
      ? `<a class="project-case-link" href="${routeHref(`/projects/${slug}`)}"><i class="bi bi-journal-text"></i> <span data-i18n="common.caseStudy">Case study</span></a>`
      : "",
    demo
      ? `<a href="${demo}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> <span data-i18n="common.live">Live</span></a>`
      : "",
    repo
      ? `<a href="${repo}" target="_blank" rel="noopener"><i class="bi bi-github"></i> <span data-i18n="common.code">Code</span></a>`
      : "",
  ]
    .filter(Boolean)
    .join("");

  const revealClass = withReveal
    ? ` reveal reveal-delay-${Math.min(index + 1, 5)}`
    : "";

  return /* html */ `
    <article class="project-card${revealClass}" data-categories="${categories.join(",")}">
      <div class="project-thumb">${thumb}${
        status
          ? `<span class="project-status" data-i18n="common.inDevelopment">In development</span>`
          : ""
      }</div>
      <div class="project-body">
        <h3 data-i18n="projects.${projectKey}.title">${title}</h3>
        <p data-i18n="projects.${projectKey}.desc">${desc}</p>
        <div class="tag-list">${tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        ${links ? `<div class="project-links">${links}</div>` : ""}
      </div>
    </article>`;
}
