export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tools: string[];
  linkText: string;
  linkUrl: string;
  liveUrl?: string;
  featured?: boolean;
  architectureSummary?: string;
  architectureFlow?: string[];
  highlights?: string[];
  metrics?: ProjectMetric[];
  challenges?: string;
  securityControls?: string[];
}

export const DATA = {
  name: "Majidulla SK",
  title: "AI Full-Stack Engineer | DevOps & Cloud Specialist",
  email: "majidullask04@gmail.com",
  phone: "+91 62944 12062",
  phoneRaw: "6294412062",
  location: "Hyderabad, Telangana, India",
  status: "Available for full-time and internship roles",
  availability: "Seeking AI, backend, cloud, and DevSecOps opportunities",
  about: `AI full-stack and DevSecOps engineer building resilient applications and secure cloud infrastructure. Focus areas include zero-trust CI/CD, Kubernetes, AWS, generative AI, and observability.`,
  experience: [
    {
      role: "B.Tech in Computer Science and Engineering",
      company: "Brilliant Institute of Engineering and Technology (JNTUH)",
      period: "2023 - 2027",
      location: "Hyderabad, Telangana",
      description: "CGPA: 7.5. Coursework includes operating systems, computer networks, distributed systems, databases, data structures, and software engineering.",
      highlights: [
        "Specializing in Cloud Computing, Distributed Systems, and AI/ML applications",
        "Lead technical workshops on Git, Docker, and Linux administration for peer engineering students"
      ]
    },
    {
      role: "CNCF Open Source Contributor",
      company: "Linux Foundation (LFX Mentorship)",
      period: "2024 - Present",
      location: "Remote / Open Source",
      description: "Active contributor to Cloud Native Computing Foundation (CNCF) ecosystem projects including CLOWarden and LFX Crowdfunding. Authored maintainer documentation, reviewed PRs, and streamlined developer setup workflows.",
      highlights: [
        "Resolved GitHub issue #359 clarifying LFX Crowdfunding setup and deployment pipelines",
        "Collaborated with global open source maintainers on cloud native tooling and governance"
      ]
    },
    {
      role: "AI Full-Stack & Platform Engineer",
      company: "Personal & Open Source Projects",
      period: "2023 - Present",
      location: "Hyderabad, India",
      description: "Designed production-grade DevSecOps pipelines for multi-service repositories, cutting manual deployment effort by 90%. Configured zero-trust secret scanning, automated image builds, and K3s GitOps sync with Argo CD.",
      highlights: [
        "Engineered automated pipelines with zero secret leaks across 10+ repositories",
        "Built intelligent web applications (student-os, career-ops) with React, Node, and AWS"
      ]
    },
    {
      role: "MLH Global Hack Week Participant & Builder",
      company: "Major League Hacking",
      period: "2024 - 2025",
      location: "Global / Remote",
      description: "Built full-stack web applications, tested AI agent workflows, and developed developer tools in fast-paced international collaborative hackathons.",
      highlights: [
        "Developed AI job assistant terminal tools and responsive full-stack applications",
        "Explored generative AI API integrations and real-time frontend user experiences"
      ]
    }
  ],
  recognition: [
    {
      id: "01",
      award: "In Progress / Preparing",
      title: "AWS Certified Cloud Practitioner",
      event: "Amazon Web Services",
    },
    {
      id: "02",
      award: "In Progress / Preparing",
      title: "Certified Kubernetes Administrator (CKA)",
      event: "CNCF / Linux Foundation",
    },
    {
      id: "03",
      award: "In Progress / Preparing",
      title: "HashiCorp Certified: Terraform Associate",
      event: "HashiCorp",
    },
    {
      id: "04",
      award: "Completed & Recognized",
      title: "LFX Open Source Mentorship Program",
      event: "Linux Foundation & CNCF",
    }
  ],
  projects: [
    {
      id: "01",
      title: "student-os",
      category: "Full-Stack & AI",
      description: "Flagship academic operating system and intelligent student workspace built with TypeScript, React, and AWS Amplify. Features automated schedule coordination, assignment intelligence, and real-time progress analytics.",
      tools: ["TypeScript", "React", "AWS Amplify", "Vite", "Node.js", "TailwindCSS"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/student-os",
      liveUrl: "https://majid-1.d1kytdzlw5ibag.amplifyapp.com",
      featured: true,
      architectureSummary: "Cloud-native single page web application deployed on AWS Amplify with continuous Git deployment, responsive client state management, and real-time student telemetry.",
      architectureFlow: [
        "Developer pushes updates to main branch on GitHub",
        "AWS Amplify triggers automated build and containerization",
        "TypeScript static type-checking and asset bundling via Vite",
        "Edge CDN distribution via AWS CloudFront with SSL termination",
        "Client synchronizes local state with cloud backend"
      ],
      highlights: [
        "Active production deployment on AWS Amplify with instant global edge CDN delivery",
        "High performance frontend achieving sub-second interactive page loads",
        "Comprehensive student productivity suite with intuitive dark-mode interface"
      ],
      metrics: [
        { label: "Deployment Target", value: "AWS Amplify" },
        { label: "Build Time", value: "<45s" },
        { label: "Lighthouse Score", value: "99/100" }
      ],
      securityControls: ["AWS IAM Roles", "HTTPS SSL/TLS Termination", "Strict Content Security Policies"],
      challenges: "Designing an ultra-responsive responsive UI capable of real-time scheduling analytics while maintaining seamless mobile and desktop accessibility."
    },
    {
      id: "02",
      title: "EASYCAFE",
      category: "Full-Stack & AI",
      description: "Smart digital cafe ordering and table reservation web application. Features interactive digital menu browsing, real-time cart computation, order customization, and instant deployment on Vercel.",
      tools: ["TypeScript", "React", "Vite", "TailwindCSS", "Vercel", "Node.js"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/EASYCAFE",
      liveUrl: "https://easycafe-nu.vercel.app",
      featured: true,
      architectureSummary: "Single-page application with responsive state management, client-side order orchestration, interactive cart workflows, and automated continuous deployments on Vercel edge network.",
      architectureFlow: [
        "User browses digital menu with category filtering and instant search",
        "Item customization (size, special requests) added to reactive cart",
        "Real-time subtotal and tax calculation with local persistence",
        "Table reservation & order booking flow execution",
        "Continuous edge deployment via Vercel CDN"
      ],
      highlights: [
        "Sleek mobile-first digital menu and cafe ordering experience",
        "Live in production at easycafe-nu.vercel.app",
        "Sub-100ms client-side search and category filtering"
      ],
      metrics: [
        { label: "Deployment Platform", value: "Vercel" },
        { label: "Interactive Latency", value: "<100ms" },
        { label: "Lighthouse Score", value: "98/100" }
      ],
      securityControls: ["Sanitized Inputs", "HTTPS SSL/TLS", "Edge CDN Caching"],
      challenges: "Implementing smooth mobile touch interactions and instantaneous cart state synchronization during high-velocity menu browsing."
    },
    {
      id: "13",
      title: "MR Electric Works",
      category: "Full-Stack & AI",
      description: "Production-grade offer-letter generation platform for MR. ELECTRICAL WORKS. FastAPI backend with JWT + CSRF hardening, WeasyPrint A4 PDF rendering, and a Next.js staff/candidate portal with a 5-step offer builder.",
      tools: ["FastAPI", "Next.js", "PostgreSQL", "WeasyPrint", "Alembic", "React", "TypeScript"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/MR-Electrical-Works",
      featured: true,
      architectureSummary: "Split monorepo: FastAPI (apps/api) with Pydantic validation, JWT session auth, double-submit CSRF protection and templated PDF generation; Next.js (apps/web) staff console and tokenized public candidate portal.",
      architectureFlow: [
        "HR builds an offer in the 5-step builder with training/increment policy",
        "API validates via Pydantic schemas and persists typed Offer + revisions",
        "WeasyPrint renders the A4 PDF letter in the offer template",
        "Candidate portal at /offer/[token] shows a live 3-stage compensation timeline",
        "Acceptance records typed-name, signature, consent and audit metadata"
      ],
      highlights: [
        "Frozen policy snapshots so later default changes never alter issued letters",
        "JWT token_version revocation, CSP frame-ancestors and body-size limits",
        "SHA-256 integrity fingerprint on every stored PDF, verifiable on /verify"
      ],
      securityControls: ["JWT + CSRF", "Pydantic Validation", "WeasyPrint Sandboxed Templates"]
    },
    {
      id: "14",
      title: "Attendance Checker",
      category: "Full-Stack & AI",
      description: "Zoho-integrated workforce attendance system with 30-second HMAC QR tokens, GPS geofencing, and a 5-stage face/liveness engine. Handles regularization/permission/on-duty workflow approvals and monthly muster payroll export.",
      tools: ["Node.js", "Express", "React", "PostgreSQL", "OpenCV", "Zoho API", "TypeScript"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/attendance-checker",
      featured: true,
      architectureSummary: "Backend issues signed QR tokens valid for 30s; check-in validates token + GPS distance from geofence, dedupes via cooldown, and runs a staged face/liveness pipeline before committing attendance.",
      architectureFlow: [
        "Employee scans the live QR-hashed token at an in-site terminal",
        "API verifies HMAC token, IP and GPS within the site geofence",
        "Liveness engine runs eye-blink/head-pose checks on the captured frame",
        "Attendance row is written with cooldown and sequence enforcement",
        "Monthly muster roll renders P/HD/OD/REG/A with CSV payroll export"
      ],
      highlights: [
        "Real device geolocation with Haversine distance to site fences",
        "Staged liveness prevents spoofed selfies",
        "Full workflow approvals for regularization, permission and on-duty"
      ],
      securityControls: ["HMAC QR Tokens", "Geofence Check", "Liveness Pipeline"]
    },
    {
      id: "15",
      title: "Agentic Space Explorer",
      category: "Full-Stack & AI",
      description: "A continuous multi-scale 3D cosmic journey from the user's Earth location to the observable universe, piloted by an AI astrogation agent with tool-calling and a deterministic offline fallback.",
      tools: ["React", "TypeScript", "Three.js", "GSAP", "Vite", "OpenAI-compatible"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/space-explore-agent",
      liveUrl: "https://space-explore-agent.vercel.app",
      featured: true,
      architectureSummary: "Floating-origin multi-regime logarithmic scale manager crosses 6 spatial scales (Earth map to observable universe) with GSAP camera splines and opacity crossfades, avoiding float32 jitter.",
      architectureFlow: [
        "Geolocation pins the user's exact Earth position",
        "Agent routes natural-language intent to client-executed flight tools",
        "Scale controller crossfades regimes (orbit, solar system, galaxy, universe)",
        "Keplerian elements drive real-time planetary positions",
        "Mission tours chain multiple narrated waypoints"
      ],
      highlights: [
        "6 linked spatial scales across ~27 orders of magnitude",
        "Tool-calling astrogation agent with zero-key local fallback",
        "Procedural shaders and instanced geometry at 60fps"
      ],
      securityControls: ["No hotlinked assets", "Graceful WebGL fallback"]
    },
    {
      id: "16",
      title: "KinoAI",
      category: "Applied AI",
      description: "Applied AI project exploring LLM-based workflows and media intelligence tooling, built around structured prompt pipelines and tool-calling agent patterns.",
      tools: ["Python", "OpenAI / LLM APIs", "TypeScript", "React", "FastAPI"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/KinoAI",
      featured: true,
      highlights: [
        "LLM-powered pipeline with structured output contracts",
        "Tool-calling agents for multi-step tasks"
      ]
    },
    {
      id: "17",
      title: "ExamID Pro",
      category: "Applied AI",
      description: "Examination identity & integrity tool using liveness and face verification to validate candidates before an assessment, with an audit trail of verification events.",
      tools: ["Python", "OpenCV", "React", "PostgreSQL", "FastAPI"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/ExamID-Pro",
      featured: true,
      highlights: [
        "Staged liveness before identity confirmation",
        "Immutable verification audit log"
      ],
      securityControls: ["Liveness Check", "Audit Trail"]
    },
    {
      id: "03",
      title: "3-Tier-DevSecOps-Mega-Project",
      category: "DevSecOps & Cloud",
      description: "Production-ready Jenkins Declarative Pipeline auto-building 11+ microservices with dynamic Docker discovery. Features Gitleaks secret detection, SonarQube Quality Gates, Trivy container CVE scanning, and dynamic deployment to K3s.",
      tools: ["Jenkins", "Docker", "Kubernetes (K3s)", "SonarQube", "Trivy", "Gitleaks", "Argo CD", "Bash"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/3-Tier-DevSecOps-Mega-Project",
      featured: true,
      architectureSummary: "Multi-branch Jenkins pipeline with automated discovery of modified microservices, running parallel security analysis, dockerizing images with Git commit SHA tags, and syncing with ArgoCD to a K3s Kubernetes cluster.",
      architectureFlow: [
        "Git Commit Push → Webhook triggers Jenkins Declarative Pipeline",
        "Stage 1: Gitleaks secrets scanning (Blocks pipeline if credentials found)",
        "Stage 2: SonarQube static code analysis & Quality Gate check",
        "Stage 3: Trivy vulnerability scanning on filesystem & dependencies",
        "Stage 4: Multi-architecture Docker image build & tag with Commit SHA",
        "Stage 5: Push hardened image to Docker Hub & update Helm/K8s manifests",
        "Stage 6: ArgoCD GitOps synchronizes deployment on K3s cluster"
      ],
      highlights: [
        "Zero-trust automated pipeline reducing release friction from hours to under 4 minutes",
        "Automated security scanning halts vulnerable builds before artifact generation",
        "Supports dynamic discovery of 11+ polyglot microservices"
      ],
      metrics: [
        { label: "Deployment Speedup", value: "90%" },
        { label: "Microservices Managed", value: "11+" },
        { label: "CVE Scanned Rate", value: "100%" }
      ],
      securityControls: ["Gitleaks Pre-commit & CI Gate", "SonarQube Quality Gate", "Trivy Image Scan", "RBAC Secrets Isolation"],
      challenges: "Dynamically detecting which of the 11 microservices were changed per commit to avoid redundant builds. Solved using custom Git diff parser scripts in declarative Jenkins pipeline."
    },
    {
      id: "04",
      title: "career-ops",
      category: "Full-Stack & AI",
      description: "Open-source AI job search tool and terminal agent. Scans job portals, grades listings with an A-F fit score, automatically tailors resume JSON/Markdown, and tracks applications locally inside AI coding CLIs.",
      tools: ["TypeScript", "Node.js", "AI Agent CLI", "Gemini / LLM API", "Git Automation"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/career-ops",
      liveUrl: "https://career-ops.org",
      featured: true,
      architectureSummary: "CLI + Web Agent architecture built in TypeScript that ingests candidate profile metadata, compares against target job descriptions via LLM prompt chains, and generates tailored ATS-optimized resumes and tracking dashboards.",
      architectureFlow: [
        "User supplies target Job Posting URL or text prompt",
        "Agent parses key skill requirements, experience levels, and ATS keywords",
        "Evaluates candidate resume data against criteria using AI scoring matrix",
        "Outputs match score (A-F), missing competencies, and tailored resume diff",
        "Saves application status to local SQLite/JSON datastore"
      ],
      highlights: [
        "Over 100+ tailored applications generated with automated ATS keyword matching",
        "Local-first privacy model keeping candidate information safe on device",
        "CLI and interactive web agent interface"
      ],
      metrics: [
        { label: "ATS Match Accuracy", value: "94%" },
        { label: "Time Saved Per App", value: "25 min" },
        { label: "Interface Latency", value: "<150ms" }
      ],
      securityControls: ["Local API Key Storage", "Zero-Tracking Privacy", "Sanitized Input Sanitization"],
      challenges: "Preventing AI hallucination in resume tailoring while strictly maintaining factual accuracy of candidate experience. Solved with structured prompt schema validation."
    },
    {
      id: "05",
      title: "Google Microservices DevOps Platform",
      category: "Microservices & K8s",
      description: "DevOps implementation of Google's 10-microservice cloud application. Deployed on Kubernetes with Istio Service Mesh, gRPC inter-service communication, distributed tracing, and automated telemetry.",
      tools: ["Go", "Kubernetes", "Istio", "gRPC", "Docker", "Helm", "Prometheus", "Grafana"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/Majid-s-DevOps-implementation-of-Google-s-project.",
      liveUrl: "https://cymbal-shops.retail.cymbal.dev",
      featured: true,
      architectureSummary: "Full polyglot microservice e-commerce ecosystem orchestrated on Kubernetes, utilizing Istio Envoy sidecars for mutual TLS (mTLS), traffic routing, canary rollouts, and Jaeger/Prometheus distributed telemetry.",
      architectureFlow: [
        "Ingress Gateway routes traffic through Istio Service Mesh",
        "Frontend service communicates with 9 backend services via gRPC",
        "Envoy sidecar proxies handle mTLS encryption and traffic shaping",
        "Prometheus scrapes service metrics from Kubernetes endpoints",
        "Grafana renders real-time latency, request rates, and error rate dashboards"
      ],
      highlights: [
        "Zero-trust inter-service communication enforced with Istio mTLS",
        "Canary release configuration enabling gradual traffic shifting",
        "Comprehensive health probes and automated pod self-healing"
      ],
      metrics: [
        { label: "Microservices", value: "10 Services" },
        { label: "Inter-service Protocol", value: "gRPC" },
        { label: "Telemetry Coverage", value: "100%" }
      ],
      securityControls: ["Istio mTLS", "NetworkPolicies", "Non-root Container Execution", "K8s Secrets"],
      challenges: "Managing service dependencies and distributed tracing across 10 polyglot services (Go, Python, Node, Java). Configured unified OpenTelemetry context propagation."
    },
    {
      id: "06",
      title: "Expense-tracker",
      category: "Full-Stack & AI",
      description: "Full-stack expense tracking web application featuring transaction analytics, visual financial dashboards, and automated continuous deployment on Vercel.",
      tools: ["JavaScript", "React", "Node.js", "Vercel", "Chart.js", "CSS3"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/Expense-tracker",
      liveUrl: "https://expense-tracker-delta-taupe-40.vercel.app",
      featured: true,
      architectureSummary: "Single-page React application with client-side reactive state, dynamic charting for financial breakdown, and optimized cloud hosting.",
      highlights: ["Real-time transaction computation", "Visual spending category analytics"],
      metrics: [
        { label: "Lighthouse Score", value: "98/100" },
        { label: "Load Time", value: "<0.8s" }
      ]
    },
    {
      id: "07",
      title: "AK-Memorial",
      category: "Full-Stack & AI",
      description: "Interactive tribute and memorial web platform with responsive photo galleries, narrative sections, and continuous cloud hosting on Vercel.",
      tools: ["TypeScript", "React", "Vite", "Vercel", "TailwindCSS"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/AK-Memorial",
      liveUrl: "https://ak-memorial.vercel.app",
      featured: false,
      highlights: ["Clean responsive digital tribute experience", "Optimized media gallery loading"]
    },
    {
      id: "08",
      title: "clowarden",
      category: "Open Source & CNCF",
      description: "CNCF ecosystem open-source project for cross-service resource access management. Participated in maintainer documentation and community review.",
      tools: ["Go", "CNCF", "LFX", "YAML", "Git", "Kubernetes"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/clowarden",
      liveUrl: "https://clowarden.io",
      featured: true,
      highlights: ["Active contribution in the CNCF open source community", "Cloud access policy and documentation improvements"]
    },
    {
      id: "09",
      title: "HomeoCare_2.0",
      category: "Full-Stack & AI",
      description: "Modern healthcare appointment and patient portal application featuring digital consultation booking and responsive frontend deployed on Vercel.",
      tools: ["TypeScript", "React", "Vite", "Vercel", "TailwindCSS"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/HomeoCare_2.0",
      liveUrl: "https://homeo-care-2-0.vercel.app",
      featured: false,
      highlights: ["Intuitive appointment booking workflow", "Mobile-first responsive UX"]
    },
    {
      id: "10",
      title: "ci-cd-automation",
      category: "DevSecOps & Cloud",
      description: "Automated 7-stage CI/CD security pipeline running static analysis, secrets audit, and container vulnerabilities before pushing hardened images to Docker Hub.",
      tools: ["Jenkins", "Docker", "SonarQube", "Trivy", "Gitleaks", "Bash", "Slack Notifications"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/ci-cd-automation",
      featured: false,
      architectureSummary: "Hardened Jenkins pipeline template designed for plug-and-play integration into any web or backend repository, enforcing automated security compliance.",
      highlights: ["Turnkey DevSecOps pipeline template", "Integrated build status alerts"]
    },
    {
      id: "11",
      title: "Three-Tier-Applications",
      category: "Microservices & K8s",
      description: "Containerized multi-tier full-stack application architecture deployed and managed with Docker and Docker Compose for enhanced scalability, portability, and reliability.",
      tools: ["JavaScript", "Docker", "Docker Compose", "Node.js", "MongoDB", "Nginx"],
      linkText: "GitHub Repo",
      linkUrl: "https://github.com/Majidullask04/Three-Tier-Applications",
      featured: false,
      highlights: ["Multi-tier container architecture", "Docker Compose orchestration"]
    }
  ] as Project[],
  categorizedTechStack: [
    {
      category: "Cloud & Infrastructure",
      skills: ["AWS EC2", "AWS S3", "AWS IAM", "AWS VPC", "AWS CloudFront", "AWS EKS", "AWS Amplify", "Linux (Ubuntu)", "Bash", "Terraform", "Nginx"]
    },
    {
      category: "Containers & Orchestration",
      skills: ["Docker", "Docker Compose", "Kubernetes", "K3s", "Helm", "Istio", "gRPC", "Argo CD"]
    },
    {
      category: "CI/CD & DevSecOps",
      skills: ["Jenkins", "GitHub Actions", "SonarQube", "Trivy", "Gitleaks", "Docker Hub", "Security Gates"]
    },
    {
      category: "AI & Full-Stack Development",
      skills: ["React", "TypeScript", "JavaScript", "Node.js", "Express.js", "Python", "FastAPI", "MongoDB", "MySQL", "Gemini AI"]
    },
    {
      category: "Observability & Tooling",
      skills: ["Prometheus", "Grafana", "Loki", "Git", "GitHub", "Vercel", "Vite", "REST APIs"]
    }
  ],
  links: {
    github: "https://github.com/Majidullask04",
    linkedin: "https://www.linkedin.com/in/majidulla-sk-1190a2286"
  },
};
