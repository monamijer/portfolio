import { PROJECTS } from "../data.js";
import { routeHref } from "../paths.js";
import { studyStatus } from "../studies.js";

/* ── Helper functions ───────────────────────────────────────── */
/* ── Journey helpers ────────────────────────────────────────── */
export function studyLine() {
  const { level, field } = studyStatus();
  return `${level} · ${field}`;
}

export function projectChip(key) {
  const project = PROJECTS.find((p) => p.key === key);
  if (!project) return "";
  const external = !project.slug;
  const href = project.slug
    ? routeHref(`/projects/${project.slug}`)
    : (project.demo ?? project.repo);
  const attrs = external ? ' target="_blank" rel="noopener"' : "";
  return `<li><a href="${href}"${attrs}><strong>${project.title}</strong><span>${project.tags.slice(0, 3).join(" · ")}</span></a></li>`;
}

export function skillItem({ name, i18n, projects }) {
  const label = i18n
    ? `<strong data-i18n="skills.${i18n}">${name}</strong>`
    : `<strong>${name}</strong>`;
  const used = projects
    .map((key) => PROJECTS.find((p) => p.key === key)?.title)
    .filter(Boolean)
    .join(" · ");
  return `<li>${label}${used ? `<span class="skill-used">${used}</span>` : ""}</li>`;
}

export function getServiceKey(index) {
  const keys = ["webDev", "ecommerce", "maintenance", "apiIntegration"];
  return keys[index] || `service${index}`;
}
