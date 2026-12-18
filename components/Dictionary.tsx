export type Language = "de" | "en";

export interface Project {
  id: string;
  title: string;
  tag: string;
  shortDesc: string;
  fullDesc: string;
  techStack: string[];
  image?: string;
  video?: string;
  demoUrl?: string;
  githubUrl?: string;
  status?: string;
  // Structured Read More copy. Card text stays in shortDesc.
  detail?: {
    overview: string;
    features: string[];
  };
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Experience {
  role: string;
  meta: string;
  points: string[];
}

const skillItems = {
  frontend: [
    "React",
    "JavaScript (ES6+)",
    "TypeScript",
    "Next.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "responsive design",
  ],
  apis: ["REST APIs", "Axios", "Context API", "Gemini API (DesignLens)"],
  ui: ["Material UI", "Ant Design", "Bootstrap", "Figma"],
  tools: ["Git", "GitHub", "Postman", "npm", "VS Code", "Agile/Scrum"],
  testing: [
    "Vitest, GitHub Actions (Continuous Integration), Vercel (Continuous Delivery)",
  ],
  ai: [
    "AI-assisted development with Cursor and AI agents: task breakdown, code review, debugging, testing and refinement",
  ],
};

const experiences: Experience[] = [
  {
    role: "Self-study & Portfolio Projects",
    meta: "Aug 2026 – Present",
    points: [
      "Built DesignLens, a bilingual (EN/DE) AI-powered UI/UX critique tool with Next.js, TypeScript and the Gemini API that turns layout and UX analysis into actionable feedback.",
      "Built Iranova, an immersive first-person 3D gallery of Iranian art and culture with Next.js, TypeScript, Three.js and React Three Fiber; trilingual (EN/DE/FA) with Persian right-to-left support, WASD and mobile walk-pad controls, detail cards with photographer credits, ambient sound, and optimized mobile rendering.",
      "Added Vitest unit tests and GitHub Actions CI workflows (lint, test, build) to DesignLens and Iranova.",
    ],
  },
  {
    role: "Frontend Developer",
    meta: "Anamis Electronic Vira Co., Iran | Feb 2024 – Aug 2024",
    points: [
      "Built and maintained the React dashboard of a traffic-control platform that detects vehicle license plates, using Material UI and Ant Design.",
      "Connected the dashboard to REST APIs (Axios) to keep data in sync, and added location-based filtering.",
      "Implemented frontend flows for secure payments.",
      "Tech: React, JavaScript, Material UI, Ant Design, Axios, REST APIs",
    ],
  },
  {
    role: "Freelance Frontend Developer",
    meta: "Remote, Iran | Dec 2022 – Jan 2024",
    points: [
      "Built a React single-page app for a virtual restaurant platform, with responsive, mobile-first design.",
      "Connected the app to backend services for menu updates and order processing.",
      "Tech: React, JavaScript, Bootstrap, Ant Design, REST APIs",
    ],
  },
  {
    role: "Frontend Developer",
    meta: "Space Time Hormozgan Co., Iran | Sep 2020 – Nov 2022",
    points: [
      "Built responsive React features and reusable UI components for a waste-collection management web panel for a client company, including a location map, separate views for managers and drivers, and a scheduling table to register and send collection requests and track their status.",
      "Handled API communication and state handling; turned Figma designs into clean frontend code together with UI/UX designers.",
      "Tech: React, JavaScript, Figma, REST APIs",
    ],
  },
  {
    role: "IT Support Assistant",
    meta: "Iran Insurance Company, Iran | Jan 2017 – Feb 2020",
    points: [
      "Provided hardware and software support in Windows environments, including user account onboarding and troubleshooting.",
    ],
  },
  {
    role: "Family period (childcare)",
    meta: "2013 – 2017",
    points: [],
  },
];

const additionalExperiences: Experience[] = [
  {
    role: "Gastronomy Staff (Part-Time)",
    meta: "Intercity Hotel, Berlin, Germany | May 2025 – Present",
    points: [
      "Support day-to-day kitchen operations in a fast-paced team, communicating with colleagues in German.",
      "Reliable, organized work with clear time management during busy shifts.",
    ],
  },
];

const education = [
  "MSc in Information Technology Management — Berlin School of Business and Innovation (BSBI), Berlin | Oct 2024 – Aug 2026 | First term online from Iran, moved to Berlin in Feb 2025",
  "MSc in Computer Cognition Technology — University of Mysore, India | 2011 – Jun 2013",
  "BSc in Computer Software Engineering — University of Science and Application, Iran | 2007 – 2010",
];

const certificates = [
  "Web Development Course (54 hours) | Certificate: 27 Jan 2020",
];

const languagesDe = [
  "Persisch / Farsi: Muttersprache",
  "Englisch: Fließend",
  "Deutsch: B1, B2 in Vorbereitung",
];

const languagesEn = [
  "Persian / Farsi: Native",
  "English: Fluent",
  "German: B1, B2 in progress",
];

const designLensEn: Project = {
  id: "designlens",
  title: "DesignLens",
  tag: "Next.js / TypeScript / Tailwind CSS",
  shortDesc:
    "An AI-powered UI/UX design critique tool that helps improve website layouts and user experiences through actionable feedback.",
  fullDesc:
    "Responsive frontend application with reusable components and an English/German language switch, built with AI-assisted development and iterative refinement.",
  techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
  video: "/designlens-demo.mp4",
  demoUrl: "https://designlens-app.vercel.app/",
  githubUrl: "https://github.com/Salimeh1364",
};

const designLensDe: Project = {
  ...designLensEn,
  shortDesc:
    "Ein KI-gestütztes UI/UX-Design-Kritik-Tool, das Website-Layouts und Nutzererlebnisse durch umsetzbares Feedback verbessert.",
  fullDesc:
    "Responsive Frontend-Anwendung mit wiederverwendbaren Komponenten und einem Sprachwechsel zwischen Englisch und Deutsch, entstanden mit KI-gestützter Entwicklung und schrittweiser Verfeinerung.",
};

// Shared Iranova copy. Persian is not a Dictionary language (only "de" | "en").
const iranovaTitle = "Iranova — Immersive 3D Art & Culture Gallery";
const iranovaTag =
  "NEXT.JS / TYPESCRIPT / THREE.JS / REACT THREE FIBER / WEBGL / TAILWIND CSS / I18N (EN / DE / FA)";
const iranovaTech = [
  "Next.js",
  "TypeScript",
  "Three.js",
  "React Three Fiber",
  "WebGL",
  "Tailwind CSS",
  "i18n (EN / DE / FA)",
];
// Swap these two constants to point the modal buttons at another deployment or repo.
const iranovaDemoUrl = "https://iranova.vercel.app/";
const iranovaGithubUrl = "https://github.com/Salimeh1364";
const galleryDescriptionEn =
  "An interactive 3D art and culture gallery featuring multilingual support (EN, DE, FA), realistic museum lighting, walkable garden terrace access, and interactive artist biographies.";
const iranovaOverviewEn =
  "Interactive 3D museum experience celebrating Iranian art, poetry, and cultural heritage (Phase 1 completed).";
const iranovaFeaturesEn = [
  "First-person/pointer-lock and click-to-walk navigation",
  "Classic fluted columns with warm architectural uplighting",
  "Auto-opening glass doors leading to a walkable stone garden terrace",
  "Glassmorphic artwork hover tooltips",
  "Interactive multilingual artist biographies (EN · DE · FA)",
];
const iranovaOverviewDe =
  "Interaktives 3D-Museumserlebnis, das iranische Kunst, Poesie und kulturelles Erbe feiert (Phase 1 abgeschlossen).";
const iranovaFeaturesDe = [
  "First-Person- und Pointer-Lock-Navigation sowie Klick-zum-Gehen",
  "Klassische kannelierte Säulen mit warmer architektonischer Aufwärtsbeleuchtung",
  "Automatisch öffnende Glastüren zu einer begehbaren Garten-Steinterrasse",
  "Glasmorphe Hover-Tooltips für die Kunstwerke",
  "Interaktive mehrsprachige Künstlerbiografien (EN · DE · FA)",
];

const applyFlowDescriptionEn =
  "A personal job application tracker to organize applications, monitor progress, and visualize job search statistics.";

const galleryDe: Project = {
  id: "portfolio-brand",
  title: iranovaTitle,
  tag: iranovaTag,
  // No status: finished projects do not show a badge. ApplyFlow still uses "In Entwicklung".
  shortDesc:
    "Eine interaktive 3D-Kunst- und Kulturgalerie mit mehrsprachiger Unterstützung (EN, DE, FA), realistischer Museumsbeleuchtung, begehbarem Gartenzugang und interaktiven Künstlerbiografien.",
  fullDesc: iranovaOverviewDe,
  detail: {
    overview: iranovaOverviewDe,
    features: iranovaFeaturesDe,
  },
  techStack: iranovaTech,
  video: "/iranova-demo.mp4",
  demoUrl: iranovaDemoUrl,
  githubUrl: iranovaGithubUrl,
};

const applyFlowDe: Project = {
  id: "minimal-app",
  title: "ApplyFlow",
  tag: "Next.js / TypeScript / Supabase / Recharts",
  status: "In Entwicklung",
  shortDesc:
    "Ein persönlicher Bewerbungstracker, um Bewerbungen zu organisieren, den Fortschritt zu verfolgen und Statistiken zur Jobsuche sichtbar zu machen.",
  fullDesc:
    "Ein persönlicher Bewerbungstracker, um Bewerbungen zu organisieren, den Fortschritt zu verfolgen und Statistiken zur Jobsuche sichtbar zu machen.",
  techStack: ["Next.js", "TypeScript", "Supabase", "Recharts"],
};

const galleryEn: Project = {
  id: "portfolio-brand",
  title: iranovaTitle,
  tag: iranovaTag,
  // No status: finished projects do not show a badge. ApplyFlow still uses "In Development".
  shortDesc: galleryDescriptionEn,
  fullDesc: iranovaOverviewEn,
  detail: {
    overview: iranovaOverviewEn,
    features: iranovaFeaturesEn,
  },
  techStack: iranovaTech,
  video: "/iranova-demo.mp4",
  demoUrl: iranovaDemoUrl,
  githubUrl: iranovaGithubUrl,
};

const applyFlowEn: Project = {
  id: "minimal-app",
  title: "ApplyFlow",
  tag: "Next.js / TypeScript / Supabase / Recharts",
  status: "In Development",
  shortDesc: applyFlowDescriptionEn,
  fullDesc: applyFlowDescriptionEn,
  techStack: ["Next.js", "TypeScript", "Supabase", "Recharts"],
};

export const dictionary = {
  de: {
    nav: { work: "Arbeiten", about: "Über mich", contact: "Kontakt" },
    name: "Salimeh Miranipour",
    role: "Frontend Developer | React · TypeScript · Next.js | MSc IT Management",
    location: "Berlin, Germany",
    availability:
      "Berechtigt zur Vollzeitbeschäftigung in Deutschland | Offen für einen Umzug innerhalb Deutschlands",
    subtitle: "Frontend Developer | React · TypeScript · Next.js | MSc IT Management",
    title: "Salimeh Miranipour",
    desc: "Frontend-Entwicklerin mit 4 Jahren Erfahrung im Aufbau von React-Dashboards, Single-Page-Applications und wiederverwendbaren UI-Komponenten, mit REST-API-Anbindung und Umsetzung von Figma in Code.",
    btnWork: "PROJEKTE SEHEN",
    btnContact: "KONTAKT",
    projectsTitle: "AUSGEWÄHLTE ARBEITEN",
    aboutTitle: "ÜBER MICH",
    aboutDesc:
      "Frontend-Entwicklerin mit 4 Jahren Erfahrung in React, JavaScript und TypeScript. Ich baue Dashboards, Single-Page-Applications und wiederverwendbare UI-Komponenten, binde REST-APIs an und setze Figma-Designs in sauberen Code um. Mit einem MSc in IT Management (BSBI Berlin) verbinde ich technische Umsetzung mit Projekt- und Prozessverständnis. Aktuelle Projekte: DesignLens, ein KI-gestütztes UI/UX-Kritik-Tool (Next.js, TypeScript, Gemini API), und Iranova, eine mehrsprachige 3D-Kunstgalerie (Three.js, EN/DE/FA). Ich arbeite strukturiert mit KI-Coding-Tools wie Cursor: Aufgaben zerlegen, generierten Code prüfen, testen und verfeinern. Fließendes Englisch; Deutsch B1, B2 in Vorbereitung.",
    skillsTitle: "KENNTNISSE",
    experienceTitle: "BERUFSERFAHRUNG",
    additionalExperienceTitle: "WEITERE BERUFSERFAHRUNG",
    educationTitle: "AUSBILDUNG",
    certificatesTitle: "ZERTIFIKATE & KURSE",
    languagesTitle: "SPRACHEN",
    modalBtnDemo: "LIVE DEMO ANSEHEN",
    modalBtnGithub: "GITHUB",
    modalClose: "Schließen",
    detailOverview: "Überblick & Rolle",
    detailFeatures: "Wichtige Funktionen",
    detailTech: "Tech-Stack",
    readMore: "Mehr lesen",
    backToTop: "Nach oben",
    skillGroups: [
      { title: "Frontend", items: skillItems.frontend },
      { title: "APIs & State", items: skillItems.apis },
      { title: "UI & Design", items: skillItems.ui },
      { title: "Tools & Workflow", items: skillItems.tools },
      { title: "Testing & CI/CD", items: skillItems.testing },
      { title: "KI-gestützte Entwicklung", items: skillItems.ai },
    ] as SkillGroup[],
    experiences,
    additionalExperiences,
    education,
    certificates,
    languages: languagesDe,
    projects: [designLensDe, galleryDe, applyFlowDe] as Project[],
  },
  en: {
    nav: { work: "Work", about: "About", contact: "Contact" },
    name: "Salimeh Miranipour",
    role: "Frontend Developer | React · TypeScript · Next.js | MSc IT Management",
    location: "Berlin, Germany",
    availability:
      "Authorized for full-time work in Germany | Open to relocation within Germany",
    subtitle: "Frontend Developer | React · TypeScript · Next.js | MSc IT Management",
    title: "Salimeh Miranipour",
    desc: "Frontend Developer with 4 years of experience building React dashboards, single-page applications and reusable UI components, with REST API integration and Figma-to-code work.",
    btnWork: "VIEW WORK",
    btnContact: "GET IN TOUCH",
    projectsTitle: "SELECTED WORKS",
    aboutTitle: "ABOUT ME",
    aboutDesc:
      "Frontend developer with 4 years of experience in React, JavaScript and TypeScript, building dashboards, single-page applications and reusable UI components with REST API integration and Figma-to-code implementation. With an MSc in IT Management (BSBI Berlin), I combine hands-on development with project and process understanding. Recent work includes DesignLens, an AI-powered UI/UX critique tool (Next.js, TypeScript, Gemini API), and Iranova, a multilingual 3D art gallery (Three.js, EN/DE/FA). I use AI coding tools such as Cursor in a structured way: breaking work into tasks, reviewing generated code, testing and refining it. Fluent English; German B1, B2 in progress.",
    skillsTitle: "SKILLS",
    experienceTitle: "EXPERIENCE",
    additionalExperienceTitle: "ADDITIONAL WORK EXPERIENCE",
    educationTitle: "EDUCATION",
    certificatesTitle: "CERTIFICATES & COURSES",
    languagesTitle: "LANGUAGES",
    modalBtnDemo: "VIEW LIVE DEMO",
    modalBtnGithub: "GITHUB",
    modalClose: "Close",
    detailOverview: "Overview & Role",
    detailFeatures: "Key Features",
    detailTech: "Tech Stack",
    readMore: "Read More",
    backToTop: "Back to top",
    skillGroups: [
      { title: "Frontend", items: skillItems.frontend },
      { title: "APIs & State", items: skillItems.apis },
      { title: "UI & Design", items: skillItems.ui },
      { title: "Tools & Workflow", items: skillItems.tools },
      { title: "Testing & CI/CD", items: skillItems.testing },
      { title: "AI-assisted development", items: skillItems.ai },
    ] as SkillGroup[],
    experiences,
    additionalExperiences,
    education,
    certificates,
    languages: languagesEn,
    projects: [designLensEn, galleryEn, applyFlowEn] as Project[],
  },
};
