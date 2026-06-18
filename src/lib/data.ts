export const profile = {
  name: "Grace Rasaily",
  role: "Web Developer / Software Product Developer",
  location: "Patan, Lalitpur, Nepal",
  siteUrl: "https://gracerasaily.vercel.app",
  pitch:
    "Full-stack developer building informatinn management systems, business tech solutions and platforms. Currently digging into Rust and systems programming.",
  bio: "I build software that solves real business problems — inventory systems, ERPs, event platforms, real-time tools. JavaScript and TypeScript are home base; lately I'm moving toward Rust, async runtimes, and the lower-level parts of how systems actually work. I'd rather understand the foundation than ship a shortcut.",
  email: "rasailygrace56@gmail.com",
  phone: "+977 9813623491",
  linkedin: "https://www.linkedin.com/in/grace-rasaily-a53263206/",
  github: "https://github.com/Grace-Rasaily780",
} as const;

export type ExperienceEntry = {
  role: string;
  org: string;
  start: string;
  end: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "React Developer",
    org: "Autonomous Technology",
    start: "Mar 2025",
    end: "Jul 2025",
    bullets: [
      "Developed and maintained complex ERP-like systems including a Jewelry Management System and a Pharmacy Management System using React, enhancing operational workflows for inventory, sales, and reporting.",
      "Introduced a custom printing module by integrating React with QZ Tray, enabling label printing directly from the web interface, streamlining print workflows for barcodes, invoices, and product tags.",
    ],
  },
  {
    role: "Head of Technology",
    org: "Innovative Youth Nepal Foundation",
    start: "Aug 2024",
    end: "Present",
    bullets: [
      "Leading technological initiatives to enhance event management experience.",
      "Implementing software solutions to support organizational goals.",
    ],
  },
  {
    role: "District IT Head",
    org: "Interact District 3292 — Nepal & Bhutan",
    start: "Nov 2022",
    end: "Jun 2024",
    bullets: [
      "Developed and maintained web applications for digital engagement.",
      "Provided IT training and support for members and volunteers.",
      "Led a team of IT officers working across the country.",
    ],
  },
  {
    role: "Chief Technology Officer",
    org: "Navya Nepal",
    start: "Jun 2023",
    end: "May 2024",
    bullets: [
      "Led the development of digital solutions for social initiatives.",
      "Designed and implemented secure and scalable IT infrastructures.",
      "Collaborated with stakeholders to align technology strategies with organizational goals.",
    ],
  },
  {
    role: "Web Developer",
    org: "CABTM Nepal Pvt. Ltd",
    start: "Nov 2021",
    end: "Jan 2024",
    bullets: [
      "Developed and maintained websites and web applications, including the operations dashboard.",
      "Optimized website performance and enhanced user experience.",
      "Integrated APIs and managed backend database functionality.",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tech: string[];
  features?: string[];
  links?: { github?: string; demo?: string };
  hasRepo: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "know-your-neta-jiu",
    title: "Know Your Neta Jiu",
    summary:
      "Uncensored political opinion-sharing and politician info platform.",
    description:
      "A platform built for uncensored political opinion sharing and collecting information on politicians — aimed at improving public accountability and access to political data.",
    tech: ["React", "Node.js", "MongoDB"],
    links: { github: "https://github.com/Shaillinahub/KnowYourNetaJiu" },
    hasRepo: true,
    featured: true,
  },
  {
    slug: "boring-finance",
    title: "Boring Finance",
    summary:
      "Minimalist finance tracker implementing the 50-30-20 budgeting rule.",
    description:
      "A minimalist and modular finance tracking web application that implements the 50-30-20 budgeting rule, helping users split income into needs, wants, and savings without spreadsheet overhead.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    links: { github: "https://github.com/Grace-Rasaily780/boringfinance" },
    hasRepo: true,
    featured: true,
  },
  {
    slug: "pharmacy-management-system",
    title: "Pharmacy Management System",
    summary: "ERP-style system for pharmacy inventory, sales, and reporting.",
    description:
      "A complex ERP-like system built for pharmacy operations — covering inventory, purchase and sales management, stock tracking, and reporting. Built during a production engagement at Autonomous Technology, including a custom QZ Tray printing integration for barcode and label workflows.",
    tech: ["React", "Node.js", "PostgreSQL"],
    hasRepo: false,
    featured: true,
  },
  {
    slug: "jewelry-management-system",
    title: "Jewelry Management System",
    summary:
      "ERP-like system for jewelry inventory, sales, and operational workflows.",
    description:
      "An ERP-style system for jewelry retail operations, handling inventory, sales, and reporting workflows. Built alongside the Pharmacy Management System at Autonomous Technology, sharing the same printing and reporting infrastructure.",
    tech: ["React", "Node.js", "PostgreSQL"],
    hasRepo: false,
  },
  {
    slug: "hrms",
    title: "Human Resource Management System",
    summary: "Enterprise HR software for workforce management.",
    description:
      "Enterprise-grade HR software covering employee management, attendance tracking, leave management, payroll, and performance tracking with reporting and analytics.",
    tech: ["Next.js", "PostgreSQL", "Prisma"],
    hasRepo: false,
  },
  {
    slug: "event-management-system",
    title: "Event Management System",
    summary: "Event creation, registration, and ticketing platform.",
    description:
      "A complete event management and ticketing platform supporting event creation, registration, QR-code check-in, multi-organizer support, ticket management, custom registration forms, and payment gateway integration.",
    tech: ["Next.js", "PostgreSQL", "WebSockets"],
    hasRepo: false,
  },
  {
    slug: "campus-management-platform",
    title: "Campus Management Platform",
    summary: "Centralized platform for student and institution management.",
    description:
      "A centralized platform for educational institutions covering student management, attendance, a notice board, event management, role-based access control, and real-time communication.",
    tech: ["Next.js", "PostgreSQL", "WebSockets"],
    hasRepo: false,
  },
  {
    slug: "campus-ticket-support-system",
    title: "Campus Ticket Support System",
    summary: "Helpdesk and issue-tracking platform for institutions.",
    description:
      "A helpdesk and issue-tracking platform for educational institutions — ticket submission, department routing, issue tracking, notifications, an analytics dashboard, and user management.",
    tech: ["Next.js", "PostgreSQL"],
    hasRepo: false,
  },
  {
    slug: "real-time-chat-system",
    title: "Real-Time Chat System",
    summary: "Scalable real-time messaging architecture.",
    description:
      "A real-time chat architecture focused on scalability and reliability — real-time messaging, presence tracking, event broadcasting, and socket-based communication, with an in-progress Rust implementation as a learning exercise.",
    tech: ["Node.js", "WebSockets", "Rust (learning)"],
    hasRepo: false,
  },
  {
    slug: "barcode-label-designer",
    title: "Barcode Label Designer",
    summary: "Browser-based barcode label design and printing tool.",
    description:
      "A browser-based barcode label design and printing solution — custom label design, barcode generation, print layout configuration, PDF export, and label templates. Built on the same printing workflow problem encountered in the Pharmacy Management System.",
    tech: ["React", "PDF generation"],
    hasRepo: false,
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python"],
  },
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Zustand",
      "React Hook Form",
      "Zod",
      "TanStack Table",
      "ShadCN UI",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Bun.js"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma ORM"],
  },
  {
    category: "DevOps",
    items: ["Docker", "CI/CD", "Git", "GitHub", "Linux (Arch / Manjaro)"],
  },
  {
    category: "Testing",
    items: ["Cypress"],
  },
  {
    category: "Currently learning",
    items: ["Rust", "Axum", "Tokio", "Systems programming"],
  },
] as const;
