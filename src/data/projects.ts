export type Project = {
  number: string;
  title: string;
  category: string;
  status: string;
  description: string;
  technologies: string[];
};

export const projects: Project[] = [
  {
    number: "01",
    title: "College ERP Platform",
    category: "Education · Full-stack",
    status: "Ongoing",
    description:
      "An academic management platform for teachers and administrators, with unit-test workflows, subject management, and student records.",
    technologies: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma"],
  },
  {
    number: "02",
    title: "Personal Portfolio",
    category: "Portfolio · Frontend",
    status: "In progress",
    description:
      "A personal website to introduce my freelance services, share selected projects, and make it easy to contact me.",
    technologies: ["Next.js", "TypeScript", "CSS"],
  },
];