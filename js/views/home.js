import { PROFILE, PROJECTS } from "../data.js";
import { routeHref } from "../paths.js";
import { marquee } from "./marquee.js";
import { projectCard } from "./project-card.js";

/* ── HOME ───────────────────────────────────────────────────── */
export const homeView = () => /* html */ `
  <div class="container page">
    <section class="home-hero">

      <div class="hero-text reveal reveal-left">
        <span class="section-label" data-i18n="common.available">Available for freelance</span>
        <h1>
          <span class="typing-container">
            <span id="typing-text"></span>
            <span class="typing-cursor">|</span>
          </span>
        </h1>
        <p data-i18n="profile.bioShort">${PROFILE.bio.split(".")[0]}.</p>
        <div class="hero-cta">
          <a class="btn btn-primary" href="${routeHref('/projects')}">
            <i class="bi bi-grid-3x3-gap"></i> <span data-i18n="common.viewWork">View Work</span>
          </a>
          <a class="btn btn-outline" href="${routeHref('/contact')}"><span data-i18n="common.letsTalk">Let's Talk</span></a>
        </div>
      </div>

      <div class="hero-image-wrap reveal reveal-right reveal-delay-2">
        <img
          src="${PROFILE.photo}"
          alt="Portrait of ${PROFILE.name}"
          loading="eager"
          onerror="this.style.display='none'"
        />
        <p class="hero-scroll-hint" data-i18n="common.scrollToExplore">Scroll to explore</p>
      </div>

    </section>
  </div>

  ${marquee()}

  <!-- Teaser: latest projects -->
  <div class="container" style="padding-bottom: var(--space-xl)">
    <div class="reveal" style="display:flex; flex-wrap:wrap; gap:var(--space-sm); justify-content:space-between; align-items:baseline; margin-bottom:var(--space-md)">
      <h2 style="font-size:clamp(1.6rem,3vw,2.5rem)" data-i18n="common.selectedWork">Selected Work</h2>
      <a href="${routeHref('/projects')}" class="btn btn-outline" style="font-size:0.7rem" data-i18n="common.allProjects">All Projects →</a>
    </div>
    <div class="projects-grid">
      ${PROJECTS.slice(0, 2)
        .map((project, index) => projectCard(project, index, true))
        .join("")}
    </div>
  </div>
`;
