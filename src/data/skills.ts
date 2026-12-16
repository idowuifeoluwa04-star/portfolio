// Every skill on the orbit: name, which ring it sits on, where on the circle, and its logo
import {
  siReact,
  siTypescript,
  siTailwindcss,
  siNodedotjs,
  siMongodb,
  siGit,
  siVercel,
  siGithub,
} from "simple-icons";

export type Skill = {
  name: string;
  ring: "outer" | "inner";
  angle: number; // degrees round the circle: -90 is the top, 0 is the right
  path?: string; // the real logo shape from simple-icons
  letter?: "A" | "R" | "L"; // AutoCAD, Revit and Lumion use a small drawn icon instead
};

export const skills: Skill[] = [
  // outer ring: development
  { name: "React", ring: "outer", angle: -90, path: siReact.path },
  { name: "TypeScript", ring: "outer", angle: -45, path: siTypescript.path },
  { name: "Tailwind", ring: "outer", angle: 0, path: siTailwindcss.path },
  { name: "Node.js", ring: "outer", angle: 45, path: siNodedotjs.path },
  { name: "MongoDB", ring: "outer", angle: 90, path: siMongodb.path },
  { name: "Git", ring: "outer", angle: 135, path: siGit.path },
  { name: "Vercel", ring: "outer", angle: 180, path: siVercel.path },
  { name: "GitHub", ring: "outer", angle: 225, path: siGithub.path },

  // inner ring: architecture (three tools, evenly spaced)
  { name: "AutoCAD", ring: "inner", angle: -90, letter: "A" },
  { name: "Revit", ring: "inner", angle: 30, letter: "R" },
  { name: "Lumion", ring: "inner", angle: 150, letter: "L" },
];
