export type TechItem = {
  title: string;
  items: string[];
};

export const TECH_DATA: TechItem[] = [
  {
    title: "Frontend Development",
    items: [
      "Next.js",
      "TanStack Query",
      "TypeScript",
      "JavaScript",
      "React",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    items: [
      "Elysia.js",
      "Node.js",
      "REST APIs",
      "API Design",
      "Authentication",
    ],
  },
  {
    title: "Database & ORM",
    items: [
      "PostgreSQL",
      "Prisma ORM",
      "MongoDB",
      "Neon",
      "Database Design",
      "Data Modelling",
    ],
  },
  {
    title: "Tools & Workflow",
    items: ["Git", "GitHub", "Figma", "VS Code", "bun", "npm", "pnpm"],
  },
];
