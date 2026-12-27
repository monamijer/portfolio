import { PROFILE, SKILL_GROUPS, SERVICES, KEY_PROJECTS, MILESTONES } from "../data.js";
import { routeHref, assetUrl } from "../paths.js";
import { studyStatus } from "../studies.js";
import { studyLine, projectChip, skillItem, getServiceKey } from "./about-helpers.js";

/* ── ABOUT ──────────────────────────────────────────────────── */
export const aboutView = () => /* html */ `
  <div class="container page">
    <div class="about-grid">

      <div class="about-photo reveal reveal-left">
        <img
          src="${PROFILE.photo}"
          alt="Portrait of ${PROFILE.name}"
          loading="lazy"
          onerror="this.parentElement.style.background='var(--surface)'"
        />
      </div>

      <div class="about-content">
        <div class="reveal">
          <span class="section-label" data-i18n="common.aboutMe">About me</span>
          <h1>${PROFILE.name}</h1>
          <p data-i18n="profile.bio">${PROFILE.bio}</p>
        </div>

        <div class="info-grid reveal reveal-delay-1">
          <div class="info-item"><strong data-i18n="common.location">Location</strong><span data-i18n="profile.location">${PROFILE.location}</span></div>
          <div class="info-item"><strong data-i18n="common.education">Education</strong><span>${studyLine()}</span></div>
          <div class="info-item"><strong data-i18n="common.expertise">Expertise</strong><span data-i18n="profile.expertise">${PROFILE.expertise}</span></div>
          <div class="info-item"><strong data-i18n="common.status">Status</strong><span data-i18n="profile.activity">${PROFILE.activity}</span></div>
          <div class="info-item">
            <strong data-i18n="common.email">Email</strong>
            <a href="mailto:${PROFILE.email}" style="color:var(--accent-text)">${PROFILE.email}</a>
          </div>
        </div>

        <div class="reveal reveal-delay-2" style="display:flex;flex-wrap:wrap;gap:var(--space-sm)">
          <a class="btn btn-primary" href="${routeHref('/contact')}">
            <i class="bi bi-send"></i> <span data-i18n="common.getInTouch">Get in touch</span>
          </a>
          <a class="btn btn-outline" data-cv href="${assetUrl('docs/monami-jerome-cv-en.pdf')}" download>
            <i class="bi bi-download"></i> <span data-i18n="common.downloadCv">Download CV</span>
          </a>
        </div>

        <!-- Journey -->
        <div class="journey-section reveal">
          <h2 data-i18n="journey.title">Journey</h2>
          <ol class="journey">
            ${MILESTONES.map(
              ({ year, key }) => `
              <li><time>${year}</time><span data-i18n="journey.${key}">${key}</span></li>`,
            ).join("")}
            <li class="current">
              <time>${studyStatus().academicYear}</time>
              <div>
                <span data-i18n="journey.university">Studying at ${studyStatus().school}</span>
                <small>${studyLine()}</small>
              </div>
            </li>
          </ol>

          <h3 data-i18n="journey.keyProjects">Key projects</h3>
          <ul class="journey-projects">
            ${KEY_PROJECTS.map(projectChip).join("")}
          </ul>
        </div>

        <!-- Skills -->
        <div class="skills-section reveal">
          <h2 data-i18n="common.skills">Skills</h2>
          <div class="skill-groups">
            ${SKILL_GROUPS.map(
              ({ level, items }) => `
              <section class="skill-group">
                <h3 data-i18n="skills.levels.${level}">${level}</h3>
                <ul>
                  ${items.map(skillItem).join("")}
                </ul>
              </section>`,
            ).join("")}
          </div>
        </div>

        <!-- Services -->
        <div class="services-section reveal reveal-delay-1">
          <h2 data-i18n="common.services">Services</h2>
          <div class="services-grid">
            ${SERVICES.map(({ icon, title, desc }, index) => {
              const serviceKey = getServiceKey(index);
              return `
              <div class="service-card reveal reveal-delay-${index + 1}">
                <i class="bi ${icon}"></i>
                <h3 data-i18n="services.${serviceKey}.title">${title}</h3>
                <p style="font-size:.8rem;color:var(--muted);margin-top:.4rem" data-i18n="services.${serviceKey}.desc">${desc}</p>
              </div>`;
            }).join("")}
          </div>
        </div>

      </div>
    </div>
  </div>
`;
