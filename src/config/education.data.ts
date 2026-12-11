export type EducationCourse = {
  title: string;
  grade: string;
};

export type EducationItem = {
  institution: string;
  degree: string;
  period: string;
  grade?: string;
  credentialUrl?: string;
  courses?: EducationCourse[];
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    institution: "SAE London",
    degree: "Bachelor's degree, Web Development",
    period: "Sep 2025 — Aug 2027",
    grade: "1",
    courses: [
      { title: "Web Development Basics", grade: "First Class" },
      { title: "Front-end Fundamentals", grade: "First Class" },
      { title: "Web Design Fundamentals", grade: "First Class" },
      { title: "Back-end Fundamentals", grade: "First Class" },
      { title: "Creative Studio 1: Industry Workflows", grade: "First Class" },
    ],
  },
  {
    institution: "Codecademy",
    degree: "Full-Stack Engineer Career Path",
    period: "Issued Sep 2026",
    credentialUrl:
      "https://www.codecademy.com/profiles/tag8633217890/certificates/ffd0f42cce1a44e9a0108b365047a0a6",
  },
  {
    institution: "North Kent College",
    degree: "Associate's degree, Information Technology",
    period: "Sep 2023 — Jun 2024",
    grade: "2:1",
    courses: [
      { title: "Website Development", grade: "Distinction" },
      { title: "Creating Systems to Manage Information", grade: "Distinction" },
      { title: "Information Technology Systems", grade: "Merit" },
      { title: "Programming", grade: "Merit" },
      { title: "Using Social Media in Business", grade: "Pass" },
      { title: "The Internet of Things", grade: "Pass" },
    ],
  },
];
