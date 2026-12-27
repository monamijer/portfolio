import { assetUrl } from '../core/paths.js';

export const PROFILE = {
  name:       'Monami Jerome',
  title:      'Full-Stack Web Developer building modern web applications with Angular, Node.js and PHP.',
  tagline:    'I craft clean, fast\nand purposeful\ndigital experiences.',
  bio:        "I'm a full-stack oriented web developer. I care about well-structured code, thoughtful UI, and products that actually serve people. I'm studying Software Engineering at Bujumbura International University.",
  location:   'Bujumbura, Burundi',
  email:      'monamijer2005@gmail.com',
  photo:      assetUrl('images/monami.webp'),
  expertise:  'Angular · Express · Node.js',
  activity:   'Student & Freelancer',
  socials: {
    github:   'https://github.com/monamijer',
    linkedin: 'https://www.linkedin.com/in/monami-j%C3%A9r%C3%B4me-025038275/',
    twitter:  'https://x.com/JeromeMonami',
    facebook: 'https://www.facebook.com/profile.php?id=100064694379155',
    instagram:'https://www.instagram.com/monamijerome/',
  },
};

// Levels replace the old percentages. "projects" are PROJECTS keys where the
// skill is really used; edit levels here, the About page renders them.
export const SKILL_GROUPS = [
  {
    level: 'advanced',
    items: [
      { name: 'HTML & CSS', i18n: 'htmlCss', projects: ['psag', 'selfDriving', 'portfolio'] },
    ],
  },
  {
    level: 'proficient',
    items: [
      { name: 'JavaScript',  i18n: 'javascript', projects: ['psag', 'portfolio'] },
      { name: 'Angular',     i18n: 'angular',    projects: ['optimal'] },
      { name: 'Git & CI/CD', i18n: 'gitCicd',    projects: ['portfolio'] },
    ],
  },
  {
    level: 'working',
    items: [
      { name: 'Node / Express', i18n: 'nodeExpress', projects: [] },
    ],
  },
  {
    level: 'also',
    items: [
      { name: 'PHP & MySQL',       projects: ['psag', 'selfDriving'] },
      { name: 'Python & Django',   projects: ['django'] },
      { name: 'Java & Spring Boot', projects: ['serieTracker'] },
    ],
  },
];

export const SERVICES = [
  { icon: 'bi-code-slash', title: 'Web Development', desc: 'Responsive, performant sites from scratch.' },
  { icon: 'bi-cart3',      title: 'E-Commerce',      desc: 'Storefronts with payment integration.' },
  { icon: 'bi-tools',      title: 'Maintenance',     desc: 'Ongoing support and improvements.' },
  { icon: 'bi-plug',       title: 'API Integration', desc: 'REST APIs with Node.js & Express.' },
];

export const PROJECTS = [
  {
    key:   'optimal',
    slug:  'optimal',
    status: 'in-development',
    title: 'Optimal',
    desc:  'Academic documentation platform that turns course Markdown into clean study pages, with a live table of contents, scroll tracking and dark mode.',
    tags:  ['Angular 19', 'TypeScript', 'Signals', 'Markdown'],
	demo: 'https://monamijer.github.io/optimal',
    repo:  'https://github.com/monamijer/optimal',
    image: assetUrl('images/optimal/course.webp'),
    categories: ['web'],
  },
  {
    key:   'psag',
    title: 'PSAG Parish Management',
    desc:  'Web application for managing parish activities, users, catechumens, and administration with authentication and role-based access control.',
    tags:  ['PHP', 'MySQL', 'JavaScript', 'AJAX'],
    demo:  'https://mjerome.alwaysdata.net/psag_parish',
    repo:  null,
    image: assetUrl('images/psag.webp'),
    emoji: '⛪',
    categories: ['fullstack', 'web'],
  },
  {
    key:   'django',
    title: 'Django Local Library',
    desc:  'Scalable learning library built with Django.',
    tags:  ['Python', 'Django', 'JavaScript'],
    demo:  'https://monamijer.pythonanywhere.com',
    repo:  'https://github.com/monamijer/django-local-library',
    emoji: '🏛️📰💻📖',
    categories: ['backend', 'fullstack'],
  },
  {
    key:   'selfDriving',
    title: 'Driving School Academy',
    desc:  'A WordPress-powered platform for a driving school — course listings, online booking, instructor profiles, and a custom admin dashboard.',
    tags:  ['WordPress', 'PHP', 'MySQL', 'JavaScript'],
    demo:  'https://jerome.site.je',
    image: assetUrl('images/driveschool.webp'),
    emoji: '🚗',
    categories: ['fullstack', 'web'],
  },
  {
    key:   'serieTracker',
    title: 'Serie Tracker',
    desc:  'A SpringBoot web API challenges, incremental projects, helping users to find films and series, series by name, actors and manages his views using TMDB API',
    tags:  ['SpringBoot', 'Java', 'MySQL', 'TMDB API'],
    repo:  'https://github.com/monamijer/mythra',
    image: assetUrl('images/serietracker.webp'),
    categories: ['backend', 'web'],
  },
  {
    key:   'portfolio',
    title: 'Portfolio Website',
    desc:  'This very site — a lightweight SPA built with vanilla JavaScript, a custom router, and CSS custom properties.',
    tags:  ['HTML', 'CSS', 'Vanilla JS'],
    demo:  'https://monamijer.github.io/portfolio',
    repo:  'https://github.com/monamijer/portfolio',
    image: assetUrl('images/portfolio.webp'),
    emoji: '⛩️',
    categories: ['web'],
  },
];

// Projects highlighted in the Journey section (PROJECTS keys, in order).
export const KEY_PROJECTS = ['optimal', 'serieTracker', 'psag'];

// Milestones of the Journey section. The current studies come from studies.js.
export const MILESTONES = [
  { year: '2009', key: 'primary' },
  { year: '2021', key: 'secondary' },
];
