import { DATA, type Project } from "./data";
import type {
  ExperienceItem,
  PortfolioProject,
  RecognitionItem,
  ServiceItem,
  SocialLink,
  Stat,
} from "./types";

export const HERO = {
  name: DATA.name,
  firstName: DATA.name.split(" ")[0],
  role: "AI & Platform Engineer",
  location: "Hyderabad, India",
  email: DATA.email,
  phone: DATA.phone,
  tagline:
    "I build resilient applications and secure cloud infrastructure with React, TypeScript, AWS, Kubernetes and zero-trust delivery pipelines.",
  flipWords: ["Scalable", "Modern", "Reliable", "Intelligent"],
  availability: "Available for new projects",
  mobileAvailability: "Open for work",
} as const;

export const ABOUT_PARAGRAPHS = [
  DATA.about,
  "From CNCF open-source contributions to zero-trust CI/CD pipelines, I have shipped production-ready platforms, automated security gates, and developer tooling that removes friction for engineering teams.",
] as const;

export const STATS: Stat[] = [
  { value: `${DATA.projects.length}`, label: "Projects shipped" },
  { value: `${DATA.categorizedTechStack.length}`, label: "Technical areas" },
  { value: "90%", label: "Deployment effort cut" },
  { value: "10+", label: "Repos secured" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "AI & Full-Stack Development",
    description:
      "Useful web products that bring thoughtful AI features and polished interfaces together.",
    icon: "code",
    bullets: [
      "React, TypeScript & Vite interfaces",
      "Node.js & FastAPI services",
      "AI features with Gemini / LLM APIs",
    ],
  },
  {
    id: 2,
    title: "Cloud & Platform Engineering",
    description:
      "Cloud-native services and delivery platforms designed for dependable releases.",
    icon: "cloud",
    bullets: [
      "AWS architecture, IAM & networking",
      "Docker, Kubernetes & K3s workloads",
      "Terraform & GitOps delivery",
    ],
  },
  {
    id: 3,
    title: "DevSecOps & Automation",
    description:
      "Security checks and automation built into the development workflow from day one.",
    icon: "shield",
    bullets: [
      "Jenkins & GitHub Actions pipelines",
      "Gitleaks, SonarQube & Trivy gates",
      "Argo CD canary releases",
    ],
  },
  {
    id: 4,
    title: "Open Source & Developer Tools",
    description:
      "Practical tooling, clear documentation, and improvements for engineering teams.",
    icon: "git",
    bullets: [
      "CNCF ecosystem contributions",
      "Maintainer docs & code reviews",
      "Developer workflow automation",
    ],
  },
];

const PROJECT_ACCENTS = [
  "from-aqua/40 to-royal/10",
  "from-coral/40 to-royal/10",
  "from-royal/40 to-lavender/10",
  "from-fuchsia/40 to-royal/10",
  "from-sand/40 to-coral/10",
  "from-lavender/40 to-sand/10",
];

const PROJECT_IMAGES: Record<string, string> = {
  "student-os": "/projects/student-os.jpg",
  EASYCAFE: "/projects/easycafe.jpg",
  "3-Tier-DevSecOps-Mega-Project": "/projects/3-tier-devsecops.svg",
  "career-ops": "/projects/career-ops.jpg",
  "Google Microservices DevOps Platform": "/projects/google-microservices.jpg",
  "Expense-tracker": "/projects/expense-tracker.jpg",
};

const FEATURED_PROJECTS = [
  "student-os",
  "EASYCAFE",
  "3-Tier-DevSecOps-Mega-Project",
  "career-ops",
  "Google Microservices DevOps Platform",
  "Expense-tracker",
];

const toPortfolioProject = (project: Project, index: number): PortfolioProject => {
  const subDescription =
    project.highlights?.length && project.highlights.length >= 3
      ? project.highlights
      : [
        ...(project.highlights ?? []),
        ...(project.architectureFlow ?? []).slice(0, 2),
        project.architectureSummary ?? project.description,
      ].filter(Boolean);

  return {
    id: index + 1,
    title: project.title,
    category: project.category,
    description: project.description,
    subDescription: subDescription.slice(0, 4),
    href: project.liveUrl ?? project.linkUrl,
    repo: project.linkUrl,
    live: Boolean(project.liveUrl),
    image: PROJECT_IMAGES[project.title],
    accent: PROJECT_ACCENTS[index % PROJECT_ACCENTS.length],
    tags: project.tools.slice(0, 4).map((name, tagIndex) => ({
      id: tagIndex + 1,
      name,
    })),
  };
};

export const PROJECTS: PortfolioProject[] = FEATURED_PROJECTS.map((title) =>
  DATA.projects.find((project) => project.title === title && project.featured),
)
  .filter((project): project is Project => Boolean(project))
  .map(toPortfolioProject);

export const EXPERIENCES: ExperienceItem[] = [
  DATA.experience.find((item) => item.role === "AI Full-Stack & Platform Engineer"),
  DATA.experience.find((item) => item.role === "CNCF Open Source Contributor"),
  DATA.experience.find((item) => item.role === "MLH Global Hack Week Participant & Builder"),
  DATA.experience.find((item) => item.role.startsWith("B.Tech")),
]
  .filter((item): item is NonNullable<typeof item> => Boolean(item))
  .map((item) => ({
    date: item.period,
    title: item.role,
    job: item.company,
    contents: [item.description, ...(item.highlights ?? [])],
  }));

export const RECOGNITION: RecognitionItem[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    role: "Amazon Web Services",
    body: "Cloud fundamentals, core AWS services and well-architected best practices.",
    initials: "AWS",
    accent: "from-sand to-orange",
    status: "In progress",
  },
  {
    name: "Certified Kubernetes Administrator",
    role: "CNCF / Linux Foundation",
    body: "Cluster architecture, workloads, networking and production troubleshooting.",
    initials: "CKA",
    accent: "from-royal to-lavender",
    status: "In progress",
  },
  {
    name: "Terraform Associate",
    role: "HashiCorp",
    body: "Infrastructure as code, state management and reusable module design.",
    initials: "TF",
    accent: "from-lavender to-fuchsia",
    status: "In progress",
  },
  {
    name: "LFX Mentorship Program",
    role: "Linux Foundation & CNCF",
    body: "Completed open-source mentorship contributing to cloud-native projects.",
    initials: "LFX",
    accent: "from-mint to-aqua",
    status: "Completed",
  },
  {
    name: "CNCF Open Source Contributor",
    role: "Cloud Native Computing Foundation",
    body: "Maintainer documentation, PR reviews and developer workflow improvements for CLOWarden and LFX Crowdfunding.",
    initials: "CNCF",
    accent: "from-aqua to-royal",
    status: "Active",
  },
  {
    name: "MLH Global Hack Week",
    role: "Major League Hacking",
    body: "Built full-stack applications and AI agent workflows in international hackathons.",
    initials: "MLH",
    accent: "from-coral to-royal",
    status: "Participant",
  },
];

export const SKILL_CHIPS = Array.from(
  new Set(DATA.categorizedTechStack.flatMap((group) => group.skills)),
);

export const SOCIALS: SocialLink[] = [
  {
    name: "LinkedIn",
    href: DATA.links.linkedin,
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "GitHub",
    href: DATA.links.github,
    icon: "/assets/socials/github.svg",
  },
];

export const CONTACT = {
  email: DATA.email,
  phone: DATA.phone,
  phoneRaw: DATA.phoneRaw,
  location: HERO.location,
  availability: DATA.status,
  responseTime: "Usually within 24 hours",
  resume: "/resume.pdf",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export const NAV_OFFSET = 72;

export const NAV_OBSERVER_OPTIONS: IntersectionObserverInit = {
  rootMargin: "-40% 0px -50% 0px",
  threshold: [0, 0.25, 0.5, 0.75, 1],
};

export const NAV_SCROLLED_AT = 20;
