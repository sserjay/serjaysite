export type ExperienceItem = {
  role: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "Full Stack Engineer",
    company: "Personal Projects",
    employmentType: "Self-employed",
    period: "Sep 2025 — Present",
    location: "United Kingdom",
    description:
      "Building web applications through university team projects and personal projects, with a focus on developing practical skills across frontend and backend development.",
    responsibilities: [
      "Develop web applications using Next.js, React, TypeScript, and modern web technologies.",
      "Build backend functionality and APIs using Elysia.js, Prisma, and PostgreSQL.",
      "Work with databases, including PostgreSQL through Neon and MongoDB.",
      "Use TanStack Query to manage server state and data fetching in frontend applications.",
      "Explore UI design and application layouts using Figma.",
      "Collaborate on university projects using Git and GitHub, including feature branches and pull requests.",
      "Work on personal projects to explore new ideas, improve development skills, and build applications beyond university coursework.",
    ],
  },
  {
    role: "Scrum Master",
    company: "SAE Institute",
    employmentType: "Full-time",
    period: "May 2026 — Dec 2026",
    location: "United Kingdom",
    description:
      "Working on collaborative software development projects as part of my studies at SAE Institute London, contributing to both development and team coordination.",
    responsibilities: [
      "Facilitate weekly stand-ups and sprint planning sessions.",
      "Coordinate task prioritisation and help maintain clear team workflows.",
      "Track project milestones and support the team in meeting delivery goals.",
      "Help resolve technical roadblocks by encouraging communication between team members.",
      "Support collaboration between developers throughout the project lifecycle.",
    ],
  },
];
