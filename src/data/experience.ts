// The experience cards, newest first. Change the words here and the page updates.
export type Job = {
  tag: "WEB" | "ARCHITECTURE";
  role: string;
  where: string;
  when: string;
  line: string;
};

export const experienceIntro = "Where I've worked, interned and learned.";

export const jobs: Job[] = [
  {
    tag: "WEB",
    role: "Full Stack Web Development Program & Internship",
    where: "Tech Studio Academy, Lagos",
    when: "Mar 2026 – Present",
    line: "Building web apps with HTML, CSS, JavaScript and React, and working with a team on projects.",
  },
  {
    tag: "ARCHITECTURE",
    role: "Graduate Intern, Architectural Assistant (NYSC)",
    where: "Multixept Associates Ltd, Abuja",
    when: "Jan 2025 – Dec 2025",
    line: "Worked on design development in Revit and AutoCAD, and joined site visits and client presentations.",
  },
  {
    tag: "ARCHITECTURE",
    role: "Junior Architect Designer",
    where: "Daily Project Nigeria Ltd, Lagos",
    when: "Jul 2023 – Oct 2023",
    line: "Researched building codes and zoning rules, and worked with senior architects on design ideas.",
  },
  {
    tag: "ARCHITECTURE",
    role: "Junior Architect Designer",
    where: "Daily Project Nigeria Ltd, Lagos",
    when: "Jul 2022 – Oct 2022",
    line: "Helped prepare architectural designs, plans and specifications, with drawings and models in CAD.",
  },
];
