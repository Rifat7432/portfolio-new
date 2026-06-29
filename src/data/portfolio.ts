/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Search,
  Layers,
  Code2,
  Rocket,
  Cloud,
  Database,
  Smartphone,
  Sparkles,
  Layout,
} from "lucide-react";

export const NAV: { label: string; href: string }[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Process", href: "#process" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

export const TECH: string[] = [
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "TypeScript",
  "JavaScript",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Prisma",
  "Docker",
  "AWS",
  "React Native",
  "OpenAI",
  "Tailwind CSS",
  "Redux Toolkit",
  "Socket.io",
  "DigitalOcean",
];

export const TRUST: string[] = [
  "1.5+ Years Experience",
  "Full Stack Developer",
  "AI Integrations",
  "Web & Mobile Apps",
  "Cloud Deployment",
  "REST API Development",
];

export const TIMELINE: {
  period: string;
  role: string;
  company: string;
  points: string[];
}[] = [
  {
    period: "Jun 2025 — Present",
    role: "Full Stack Developer",
    company: "Sparktech Agency",
    points: [
      "Leading end-to-end development of scalable web and mobile applications using Next.js, React.js, Node.js and Express.js.",
      "Collaborating directly with clients to transform business requirements into production-ready solutions.",
      "Managing deployments, cloud infrastructure, performance optimization, and maintaining high code quality through reviews.",
    ],
  },
  {
    period: "Jan 2025 — May 2025",
    role: "Backend Developer",
    company: "Pixmatech LTD",
    points: [
      "Developed secure REST APIs using Node.js and Express.js.",
      "Built scalable database solutions with MongoDB and PostgreSQL.",
      "Delivered full-stack features using React.js and Next.js while collaborating with cross-functional teams.",
    ],
  },
];

export const PROJECTS: {
  category: string;
  liveLink: string;
  githubLink: string;
  name: string;
  desc: string;
  features: string[];
  tech: string[];
  img: string;
  imgSizes: string;
}[] = [
  {
    category: "AI Personal Finance Platform",
    liveLink:
      "https://play.google.com/store/apps/details?id=com.RealWealth.ReHo",
    githubLink: "https://github.com/Rifat7432",
    name: "Reho",
    desc: "A production-grade AI-powered personal finance platform helping users manage income, expenses, budgets, savings and debt with intelligent financial insights and automation.",
    features: [
      "AI Financial Assistant",
      "Expense & Budget Tracking",
      "Subscription Management",
      "Real-time Chat",
      "Notifications",
      "Analytics Dashboard",
    ],
    tech: [
      "React Native",
      "Next.js",
      "Node.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "OpenAI",
      "Socket.io",
      "Docker",
      "DigitalOcean",
    ],
    img: "/projects/reho.png",
    imgSizes: "(max-width: 1024px) 100vw, 50vw",
  },
  {
    category: "Medical Placement Management Platform",
    liveLink: "https://lumieramed.com/",
    githubLink: "https://github.com/Rifat7432",
    name: "LumieraMed",
    desc: "A comprehensive medical placement platform that helps international students apply for clinical placements in China. It streamlines the entire application process by connecting students, administrators, and hospitals through dedicated role-based dashboards.",
    features: [
      "Student Application Portal",
      "Hospital Management Dashboard",
      "Admin Control Panel",
      "Application & Document Management",
      "Placement Status Tracking",
      "Role-Based Authentication",
    ],
    tech: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "JWT Authentication",
      "Docker",
      "AWS",
    ],
    img: "/projects/lumira.png",
    imgSizes: "(max-width: 1024px) 100vw, 50vw",
  },
];

export const CAPS: {
  icon: any;
  title: string;
  desc: string;
  tech: string[];
}[] = [
  {
    icon: Layout,
    title: "Frontend",
    desc: "Building responsive, accessible and modern user interfaces with performance and user experience at the core.",
    tech: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    icon: Code2,
    title: "Backend",
    desc: "Developing scalable REST APIs, authentication systems and business logic with clean architecture.",
    tech: ["Node.js", "Express.js", "TypeScript"],
  },
  {
    icon: Database,
    title: "Database",
    desc: "Designing efficient database structures for scalable applications using SQL and NoSQL databases.",
    tech: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    icon: Cloud,
    title: "Deployment",
    desc: "Deploying and maintaining production applications with Docker, AWS and DigitalOcean.",
    tech: ["Docker", "AWS", "DigitalOcean"],
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    desc: "Integrating OpenAI-powered features including AI assistants, financial insights and intelligent automation.",
    tech: ["OpenAI", "FastAPI", "AI APIs"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    desc: "Building cross-platform mobile applications with React Native for seamless user experiences.",
    tech: ["React Native", "Redux Toolkit"],
  },
];

export const PROCESS: { icon: any; title: string; desc: string }[] = [
  {
    icon: Search,
    title: "Discover",
    desc: "Understand project goals, user requirements and business challenges before implementation.",
  },
  {
    icon: Layers,
    title: "Plan",
    desc: "Design scalable architectures, APIs and database models for long-term maintainability.",
  },
  {
    icon: Code2,
    title: "Develop",
    desc: "Build clean, secure and scalable applications using modern development practices.",
  },
  {
    icon: Rocket,
    title: "Deploy",
    desc: "Deploy production-ready applications with monitoring, optimization and continuous improvements.",
  },
];

export const ESSAYS: {
  img: string;
  tag: string;
  title: string;
  desc: string;
  featured: boolean;
}[] = [
  // {
  //   img: "/blog/rest-api.png",
  //   tag: "Backend · 8 min",
  //   title: "Building Secure REST APIs with Node.js & Express",
  //   desc: "Best practices for authentication, validation, error handling and scalable API architecture.",
  //   featured: true,
  // },
  // {
  //   img: "/blog/nextjs.png",
  //   tag: "Next.js · 6 min",
  //   title: "Improving Performance in Next.js Applications",
  //   featured: false,
  // },
  // {
  //   img: "/blog/openai.png",
  //   tag: "AI · 7 min",
  //   title: "Integrating OpenAI into Production Applications",
  //   featured: false,
  // },
];
