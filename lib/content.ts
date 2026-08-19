// Single source of truth for all site content.
// Rule: no fabricated stats, no dead links. A project only gets a `link`
// if the destination actually exists.

export const identity = {
  name: "Mohammed Albajawee",
  role: "Software & AI Engineer",
  // The one host the whole SSH-session fiction uses (registered domain).
  sshHost: "albajawee.com",
  email: "albajawee@gmail.com",
  workEmail: "partnerships@husseiniprog.org",
  phone: "+964 7821717773",
  phoneHref: "tel:+9647821717773",
  location: "Karbala, Iraq",
  currentRole:
    "Head of Projects & Partnerships Committee — Al-Mubarmij Al-Husseini",
  summary:
    "I build intelligent systems — from computer-vision pipelines that track targets in drone footage to production web, desktop, and mobile applications. 5+ years turning hard problems into software that ships.",
};

export const social = [
  { id: "github", label: "GitHub", handle: "albajawee", url: "https://github.com/albajawee" },
  { id: "linkedin", label: "LinkedIn", handle: "muhammad-bj-773m", url: "https://www.linkedin.com/in/muhammad-bj-773m/" },
] as const;

// Rendered word-for-word both by the About section and by the terminal's
// `cat README.md`, so the transcript never contradicts itself.
export const about = {
  heading: "Mohammed Albajawee",
  paragraphs: [
    "Software & AI engineer with 5+ years across the stack. Strong foundation in AI and full-stack development: computer-vision systems in Python and MATLAB — including real-time drone surveillance — desktop applications in Java, web frontends in React, and mobile apps in Kotlin.",
    "Currently Head of the Projects & Partnerships Committee at Al-Mubarmij Al-Husseini, based in Karbala, Iraq.",
    "What drives me: taking a complex, ambiguous problem and shipping something reliable, fast, and pleasant to use.",
  ],
};

export type Project = {
  slug: string;
  name: string;
  nameSecondary?: string; // e.g. Arabic name
  status: string; // honest status label rendered like a shell status line
  oneLiner: string; // man-page NAME line: lowercase, single sentence fragment
  description: string;
  stack: string[];
  link?: { label: string; url: string };
};

export const projects: Project[] = [
  {
    slug: "drone-tracking",
    name: "AI-Powered Drone Tracking",
    status: "research project",
    oneLiner:
      "real-time computer-vision target detection and tracking from live drone footage",
    description:
      "Real-time computer-vision system that detects and tracks moving targets in live drone footage. Combines classical CV with trained models to keep lock on targets across frames, occlusion, and camera motion.",
    stack: ["Python", "MATLAB", "OpenCV", "TensorFlow"],
  },
  {
    slug: "hm-city",
    name: "HM-City Desktop App",
    status: "delivered / in production",
    oneLiner: "enterprise desktop application for city operations",
    description:
      "Enterprise desktop application built for HM-City: data management, reporting, and day-to-day operations in one tool. Delivered end-to-end and formally recognized by the client for quality and performance.",
    stack: ["Java", "JavaFX", "MySQL"],
    link: { label: "hmcity.info", url: "https://www.hmcity.info/" },
  },
  {
    slug: "athkaroni",
    name: "Athkaroni",
    nameSecondary: "اذكروني",
    status: "shipped / mobile",
    oneLiner: "cross-platform mobile app for daily religious content and reminders",
    description:
      "Cross-platform mobile app for daily religious content and reminders. Designed for quiet, reliable everyday use: scheduled notifications, offline content, and an interface that stays out of the way.",
    stack: ["Kotlin", "Swift", "Firebase"],
  },
  {
    slug: "analytics-dashboard",
    name: "Analytics Dashboard",
    status: "personal project",
    oneLiner: "real-time analytics platform with ML-driven insights",
    description:
      "Real-time analytics platform with ML-driven insights: live data ingestion, interactive D3 visualizations, and automated reporting for decision-making.",
    stack: ["React", "Node.js", "D3.js", "MongoDB"],
  },
];

export type SkillGroup = { id: string; label: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { id: "ai-ml", label: "ai & machine learning", items: ["Python", "MATLAB", "TensorFlow", "OpenCV"] },
  { id: "web-backend", label: "web & backend", items: ["Java", "JavaScript", "React", "Node.js"] },
  { id: "mobile", label: "mobile", items: ["Kotlin", "Swift", "React Native", "Flutter"] },
  { id: "data-cloud", label: "database & cloud", items: ["MongoDB", "PostgreSQL", "AWS", "Docker"] },
  { id: "devops", label: "devops & tooling", items: ["Git", "Jenkins", "Kubernetes", "Terraform"] },
  { id: "design", label: "design & ux", items: ["Figma", "Tailwind CSS", "Material UI", "WCAG"] },
];

export const siteUrl = "https://albajawee.com";
