// Single source of truth for CV content. Update this file when the CV changes.

// Netlify sets URL at build time; NEXT_PUBLIC_SITE_URL overrides it (e.g. custom domain).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const profile = {
  name: "Đào Quang Thiết",
  shortName: "Quang Thiet",
  role: "Frontend Software Engineer",
  years: "4+",
  email: "info.quangthietdev@gmail.com",
  phone: "+84 376 196 299",
  phoneHref: "tel:+84376196299",
  location: "Ha Dong, Ha Noi, Vietnam",
  cv: "/daoquangthiet.pdf",
  github: "https://github.com/DaoQuangThiet",
  linkedin: "https://www.linkedin.com/in/quangthietdev/",
  website: "https://beacons.ai/daoquangthiet",
};

export interface Job {
  role: string;
  company: string;
  period: string;
  tech: string[];
  points: string[];
  /** Lowercase phrases the portfolio assistant matches on. */
  aliases: string[];
}

export const jobs: Job[] = [
  {
    role: "Software Engineer",
    company: "AirQuay Vina",
    period: "Jun 2025 - Present",
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Zustand",
      "Tailwind CSS",
      "ShadCN UI",
    ],
    aliases: ["airquay", "current", "latest"],
    points: [
      "Develop and maintain a web platform connecting customers with freelancers.",
      "Build responsive, user-friendly interfaces using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Integrate AI-powered features that assist customers, improve user experience, and streamline interactions.",
      "Integrate RESTful APIs for seamless communication between frontend and backend services.",
      "Optimize application performance, accessibility, and SEO.",
      "Collaborate closely with designers, backend engineers, and product managers to deliver high-quality features.",
      "Manage application state with modern state management libraries and implement reusable UI components.",
      "Participate in code reviews, debugging, testing, and continuous improvement of the codebase in an Agile/Scrum environment.",
      "Contributed to the development of several features across both frontend and backend.",
    ],
  },
  {
    role: "Software Engineer",
    company: "BTC-Studio",
    period: "Oct 2023 - May 2025",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "RESTful API",
    ],
    aliases: ["btc"],
    points: [
      "Developed user interfaces based on Figma designs.",
      "Built a dating application using Next.js and Tailwind CSS.",
      "Leveraged TypeScript to enhance code quality, improve maintainability, and speed up error handling.",
      "Integrated and managed RESTful APIs, using TanStack Query for efficient data handling.",
      "Improved website UI/UX for a better user experience.",
      "Supported the improvement and development of products already in operation.",
      "Managed source code on GitHub and participated in cross-team code reviews.",
      "Worked with the team to solve problems and supported customers when required.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Netbase JSC",
    period: "Feb 2022 - Sep 2023",
    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Material UI",
      "Bootstrap",
      "GraphQL",
    ],
    aliases: ["netbase"],
    points: [
      "Developed an e-commerce website using Next.js and Material UI.",
      "Built a Print-on-Demand management system with React.js and Bootstrap, enhancing usability and reducing development time.",
      "Built a company introduction website.",
      "Integrated RESTful APIs and GraphQL for seamless data communication.",
      "Migrated code from JavaScript to TypeScript, enhancing maintainability.",
      "Managed source code with GitHub and GitLab, and provided customer support.",
    ],
  },
];

export interface Project {
  title: string;
  role: string;
  period: string;
  teamSize: number;
  desc: string;
  fullDesc: string[];
  tags: string[];
  links?: { label: string; url: string }[];
  /** Lowercase phrases the portfolio assistant matches on. */
  aliases: string[];
}

export const projects: Project[] = [
  {
    title: "AI-Powered Freelancer Marketplace",
    role: "Software Engineer",
    period: "Jun 2025 - Present",
    teamSize: 6,
    desc: "A modern marketplace platform, powered by AI, connecting clients with freelancers across a range of professional services.",
    fullDesc: [
      "Develop and maintain the web platform connecting clients with freelancers.",
      "Simplify the recruitment process by using AI to automatically generate job descriptions.",
      "Support users throughout the project creation process.",
    ],
    tags: ["Next.js", "TypeScript", "Zustand", "RESTful API", "Figma"],
    aliases: ["freelanc", "marketplace", "job description"],
  },
  {
    title: "Photo Sharing Application",
    role: "Software Engineer",
    period: "Jan 2025 - Mar 2025",
    teamSize: 4,
    desc: "An application that helps photographers share photos with their customers.",
    fullDesc: [
      "Built the photo sharing experience between photographers and customers.",
      "Addressed some limitations of similar applications such as Google Drive.",
    ],
    tags: ["Next.js", "Zustand", "TanStack Query", "RESTful API"],
    aliases: ["photo"],
  },
  {
    title: "Dating App for the Japanese Market",
    role: "Software Engineer",
    period: "Jan 2024 - Dec 2024",
    teamSize: 7,
    desc: "A dating app for middle-aged people in Japan, with 100+ users.",
    fullDesc: [
      "Built the dating application for a Japanese customer, targeting middle-aged users.",
      "Delivered the full functionality required by the customer.",
      "The application has reached 100+ users.",
    ],
    tags: ["Next.js", "TypeScript", "Zustand", "TanStack Query", "RESTful API"],
    aliases: ["dating", "japan"],
  },
  {
    title: "Company Introduction Website",
    role: "Software Engineer",
    period: "Oct 2022 - Sep 2023",
    teamSize: 3,
    desc: "An eye-catching, SEO-optimized website introducing the company.",
    fullDesc: [
      "Built an SEO-optimized company introduction website.",
      "Got all sub-pages indexed by using Next.js SEO tooling.",
    ],
    tags: ["Next.js", "TypeScript", "styled-components", "RESTful API"],
    aliases: ["company website", "corporate website", "company introduction"],
  },
  {
    title: "Print-on-Demand Store Management System",
    role: "Software Engineer",
    period: "May 2022 - Sep 2023",
    teamSize: 6,
    desc: "A smooth, easy-to-use system that helps sellers manage their stores.",
    fullDesc: [
      "Built a system that makes it easier for sellers to manage their Print-on-Demand stores.",
      "The application is already used by real sellers.",
    ],
    tags: ["React.js", "Bootstrap", "TanStack Query", "RESTful API"],
    aliases: ["print-on-demand", "print on demand", "store management"],
  },
  {
    title: "E-Commerce Website",
    role: "Software Engineer",
    period: "Nov 2021 - May 2022",
    teamSize: 1,
    desc: "A fully functional e-commerce website that runs smoothly across many devices.",
    fullDesc: [
      "Built the frontend of a fully functional e-commerce website as the sole developer.",
      "Ensured smooth operation and a responsive layout across many devices.",
    ],
    tags: ["Next.js", "Material UI", "GraphQL"],
    aliases: ["ecommerce", "e-commerce", "shopping"],
  },
];

export const skills = [
  {
    category: "JavaScript & Frameworks",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "React Native + Expo",
    ],
  },
  {
    category: "UI Libraries & Styling",
    items: [
      "Shadcn UI",
      "Material UI",
      "Ant Design",
      "Chakra UI",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    category: "State Management",
    items: ["Redux", "Zustand", "TanStack Query"],
  },
  {
    category: "APIs & Data Handling",
    items: ["RESTful API", "GraphQL", "Node.js", "Nest.js"],
  },
  {
    category: "Tools & Version Control",
    items: ["GitHub", "GitLab", "Expo", "Jira", "Figma"],
  },
  { category: "AI Tools", items: ["ChatGPT", "Gemini", "Claude", "Cursor"] },
];

export const education = [
  {
    degree: "Information Technology Engineer",
    school: "Electric Power University",
    year: "2018 - 2023",
    score: "GPA: 3.1/4.0",
    details: "Specialization: Software Engineering.",
  },
];
