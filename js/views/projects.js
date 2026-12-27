import { PROJECTS } from "../data.js";
import { projectCard } from "./project-card.js";

/* ── PROJECTS ───────────────────────────────────────────────── */
export const projectsView = () => /* html */ `
  <div class="container page">
    <div class="projects-header reveal">
      <span class="section-label" data-i18n="common.portfolio">Portfolio</span>
      <h1 data-i18n="common.selectedWork">Selected Work</h1>
    </div>
    <h2 class="sr-only" data-i18n="nav.projects">Projects</h2>
    <!-- Project Filters -->
    <div class="project-filters reveal reveal-delay-1" role="group" aria-label="Filter projects">
      <button class="filter-btn active" data-filter="all" aria-pressed="true">
        <span data-i18n="filters.all">All</span>
      </button>
      <button class="filter-btn" data-filter="web" aria-pressed="false">
        <i class="bi bi-globe"></i>
        <span data-i18n="filters.web">Web Apps</span>
      </button>
      <button class="filter-btn" data-filter="fullstack" aria-pressed="false">
        <i class="bi bi-layers"></i>
        <span data-i18n="filters.fullstack">Full Stack</span>
      </button>
      <button class="filter-btn" data-filter="backend" aria-pressed="false">
        <i class="bi bi-server"></i>
        <span data-i18n="filters.backend">Backend</span>
      </button>
    </div>

    <div class="projects-grid" id="projectsGrid">
      ${PROJECTS.map((project, index) => projectCard(project, index, true)).join("")}
    </div>
    
    <!-- No results message -->
    <div class="no-results" id="noResults" style="display:none">
      <i class="bi bi-search"></i>
      <p data-i18n="filters.noResults">No projects found in this category.</p>
    </div>
  </div>
`;
