export const site = {
  name: "Funmilayo Faleye",
  title: "Product Engineer & Product Designer",
  tagline:
    "I design and build digital products that look sharp, feel effortless, and solve real problems.",
  intro:
    "I bring product thinking, design clarity, and engineering execution together to turn ideas into polished experiences people actually enjoy using.",
  email: "funmilayofal@gmail.com",
  location: "Available for remote opportunities",
  availability: "Open to select projects and product roles",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/funmilayo-faleye-91498216/",
      note: "",
    },
    { label: "GitHub", href: "https://github.com/funmifal", note: "" },
  ],
};

export const about = {
  heading: "Built at the intersection of design and engineering.",
  paragraphs: [
    "I'm Funmilayo Faleye, a Product Engineer & Product Designer who loves turning complex ideas into clear, useful products. I care about the details that make a product feel premium — from the first impression to the smallest interaction.",
    "My approach is simple: understand the problem, design with purpose, and build with quality. I enjoy working across the full product journey, shaping both how a product works and how it feels.",
    "I'm driven by craft, clarity, and impact. Whether I'm refining a user flow or building an interface, I focus on creating experiences that are confident, intuitive, and built to last.",
  ],
  highlights: [
    { label: "Focus", value: "Product Design + Frontend Engineering" },
    { label: "Education", value: "B.Sc. Microbiology, Lagos State University" },
    { label: "Based", value: "Open to remote collaboration" },
  ],
};

export const skills = [
  {
    title: "Product & Design",
    description: "Turning ideas into clear, user-centered product experiences.",
    items: [
      "Product Thinking",
      "UX/UI Design",
      "User Flows",
      "Wireframing",
      "Prototyping",
      "Design Systems",
    ],
  },
  {
    title: "Frontend Engineering",
    description: "Building fast, responsive interfaces with clean, scalable code.",
    items: [
      "HTML & CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Tools & Workflow",
    description: "The tools I use to design, build, and ship with confidence.",
    items: [
      "Figma",
      "Git & GitHub",
      "VS Code",
      "Responsive Design",
      "Accessibility Basics",
      "Component-Driven Development",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  category: string;
  role: string;
  technologies: string[];
  highlights: string[];
  imageLabel: string;
};

export const projects: Project[] = [
  {
    slug: "naija-rent",
    name: "Naija Rent",
    tagline: "Connecting tenants, landlords, and agents in one place.",
    description:
      "A house rental platform built to make finding and managing rental properties easier. It brings property discovery, search, detailed listings, favourites, user roles, and viewing request management into one clear experience.",
    problem:
      "House hunting can be scattered and stressful. Tenants need a simple way to find the right property, while landlords and agents need a better way to manage listings and viewing requests.",
    category: "PropTech Platform",
    role: "Product Engineering & Product Design",
    technologies: ["Web platform"],
    highlights: [
      "Property discovery & search",
      "Property details & favourites",
      "User roles & viewing requests",
    ],
    imageLabel: "NR",
  },
  {
    slug: "daily-planner",
    name: "Daily Planner",
    tagline: "Plan your day with structure that actually sticks.",
    description:
      "An AI-powered time-blocking planner that helps users organise tasks, schedule their day, and stay on track. It includes task scheduling, missed-task rollover, user authentication, and Flutterwave subscription billing.",
    problem:
      "A long to-do list does not always turn into a realistic plan. People need a clear way to schedule tasks, recover when plans change, and keep their planning routine consistent.",
    category: "Productivity / AI",
    role: "Product Engineering & Product Design",
    technologies: ["AI-powered planning", "Flutterwave", "User authentication"],
    highlights: [
      "Time-blocking & task scheduling",
      "Missed-task rollover",
      "Subscription billing",
    ],
    imageLabel: "DP",
  },
  {
    slug: "academic-research-assistant",
    name: "Academic Research Assistant",
    tagline: "Find answers from research papers and textbooks faster.",
    description:
      "An AI-powered research assistant that uses RAG to help users search across research papers and textbooks and get useful answers from their materials.",
    problem:
      "Research materials can be long and hard to navigate. Users need a faster way to search through papers and textbooks and get clear answers without losing time.",
    category: "EdTech / AI",
    role: "Product Engineering & Product Design",
    technologies: ["RAG", "AI-powered search", "Web application"],
    highlights: [
      "Research paper & textbook search",
      "RAG-based answers",
      "Knowledge discovery support",
    ],
    imageLabel: "AR",
  },
];

export type CaseStudy = {
  slug: string;
  project: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  contribution: string;
  technologies: string[];
  outcome: string;
  note: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "naija-rent",
    project: "Naija Rent",
    title: "Making house renting easier for tenants, landlords, and agents",
    summary:
      "Naija Rent is a house rental platform designed to connect tenants with landlords and agents through a clearer property discovery and viewing request experience.",
    problem:
      "House hunting can be scattered and time-consuming. Tenants often need to search through unclear options, while landlords and agents need a practical way to present properties and manage viewing requests.",
    approach: [
      "Structured the platform around property discovery, search, and detailed property pages.",
      "Included favourites to help users keep track of properties they care about.",
      "Supported different user roles for tenants, landlords, and agents.",
      "Added viewing request management to make the next step after discovery more direct.",
    ],
    contribution:
      "Product and engineering contributions focused on shaping the core rental experience, from property discovery and listing details to role-based flows and viewing request management.",
    technologies: ["Web platform"],
    outcome:
      "A clear rental product flow that brings property search, listing details, saved properties, and viewing requests into one connected experience.",
    note: "",
  },
  {
    slug: "daily-planner",
    project: "Daily Planner",
    title: "Turning daily tasks into a plan people can follow",
    summary:
      "Daily Planner is an AI-powered time-blocking planner built to help users schedule tasks, handle missed plans, and manage access through authentication and subscriptions.",
    problem:
      "Planning a day is harder than writing a to-do list. When tasks are missed or schedules change, it becomes difficult to stay organised and keep momentum.",
    approach: [
      "Built the product around time-blocking and task scheduling.",
      "Included missed-task rollover so unfinished tasks can be carried forward.",
      "Added user authentication to support personal planning accounts.",
      "Integrated Flutterwave subscription billing for paid access.",
    ],
    contribution:
      "Product and engineering contributions covered the planning workflow and key product systems, including scheduling, missed-task rollover, authentication, and Flutterwave subscription billing.",
    technologies: ["AI-powered planning", "Flutterwave", "User authentication"],
    outcome:
      "A practical planning product that combines scheduling, task recovery, account access, and subscription billing in one workflow.",
    note: "",
  },
  {
    slug: "academic-research-assistant",
    project: "Academic Research Assistant",
    title: "Helping users get answers from research materials faster",
    summary:
      "Academic Research Assistant is an AI-powered tool that uses RAG to help users search research papers and textbooks and get relevant answers.",
    problem:
      "Research papers and textbooks contain valuable information, but finding the right answer can take a lot of time and effort.",
    approach: [
      "Used a RAG-based approach to connect user questions with relevant source material.",
      "Supported search across research papers and textbooks.",
      "Focused the experience on getting clear answers from research content.",
    ],
    contribution:
      "Product and engineering contributions focused on shaping the research question-and-answer experience around document search and RAG-based responses.",
    technologies: ["RAG", "AI", "Web application"],
    outcome:
      "A research support product direction that makes it easier to search study materials and get answers from relevant sources.",
    note: "",
  },
];

export const experience = [
  {
    role: "Product Designer",
    company: "Onionloopafrika",
    period: "2025–Present",
    summary: "Product Designer at Onionloopafrika.",
    points: [],
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
