// The project cards. Each one opens its live site in a new tab.
import tixArena from "../assets/tix-arena.png";
import taskDuty from "../assets/taskduty.png";

export type Project = {
  name: string;
  url: string;
  image: string;
};

export const projectsIntro = "Real apps I've built, live on the web.";

export const projects: Project[] = [
  {
    name: "Tix Arena",
    url: "https://tix-arena-frontend.vercel.app",
    image: tixArena,
  },
  {
    name: "TaskDuty",
    url: "https://personal-task-manager-ashen.vercel.app",
    image: taskDuty,
  },
];
