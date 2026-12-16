// Skills: title and legend on the left, orbit of logos on the right (desktop, same as before)
// Phone: a slowly turning orbit, then two sliding rows of skills with their logos
import { motion } from "framer-motion";
import { skills } from "../data/skills";
import type { Skill } from "../data/skills";
import SkillNode from "../components/SkillNode";

// where a circle sits on the orbit, worked out from its ring and angle (in % of the orbit box)
function place(angle: number, ring: "outer" | "inner") {
  const radius = ring === "outer" ? 45 : 24;
  const rad = (angle * Math.PI) / 180;
  return {
    left: `${50 + radius * Math.cos(rad)}%`,
    top: `${50 + radius * Math.sin(rad)}%`,
  };
}

// brand colours for the small logos in the phone rows
const brand: Record<string, string> = {
  React: "#61DAFB",
  TypeScript: "#3b8eea",
  Tailwind: "#06B6D4",
  "Node.js": "#5FA04E",
  MongoDB: "#47A248",
  Git: "#F05033",
  Vercel: "#ffffff",
  GitHub: "#ffffff",
};

const outerSkills = skills.filter((s) => s.ring === "outer");
const innerSkills = skills.filter((s) => s.ring === "inner");

// phone: the orbit turns very slowly, and each circle turns back so the logos stay upright
function PhoneOrbit() {
  const outerTurn = 80; // seconds for one full turn
  const innerTurn = 55;

  return (
    <div className="relative mx-auto aspect-square w-[262px] lg:hidden">
      {/* outer ring turns one way */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: outerTurn, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-[5%] rounded-full border border-dashed border-white/20" />
        {outerSkills.map((skill) => (
          <div
            key={skill.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={place(skill.angle, skill.ring)}
          >
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: outerTurn, repeat: Infinity, ease: "linear" }}
            >
              <SkillNode skill={skill} />
            </motion.div>
          </div>
        ))}
      </motion.div>

      {/* inner ring turns the other way */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: -360 }}
        transition={{ duration: innerTurn, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-[26%] rounded-full border border-dashed border-accent/50" />
        {innerSkills.map((skill) => (
          <div
            key={skill.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={place(skill.angle, skill.ring)}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: innerTurn, repeat: Infinity, ease: "linear" }}
            >
              <SkillNode skill={skill} />
            </motion.div>
          </div>
        ))}
      </motion.div>

      {/* the soft ring and the ID in the middle stay still */}
      <div className="absolute inset-[35%] rounded-full border border-accent/20" />
      <div className="absolute top-1/2 left-1/2 flex aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-[radial-gradient(circle,#3a2a12,#14110c)] shadow-[0_0_40px_rgba(255,149,0,0.25)]">
        <span className="text-[18px] font-bold">
          ID<span className="text-accent">.</span>
        </span>
      </div>
    </div>
  );
}

// phone: one chip in a sliding row (logo and name)
function Chip({ skill }: { skill: Skill }) {
  return (
    <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] px-[18px] py-[11px] text-[15px] whitespace-nowrap">
      {skill.path ? (
        <svg
          viewBox="0 0 24 24"
          className="size-5 shrink-0"
          fill={brand[skill.name] ?? "#ffffff"}
        >
          <path d={skill.path} />
        </svg>
      ) : (
        <span className="w-5 shrink-0 text-center text-[15px] font-bold text-accent">
          {skill.letter}
        </span>
      )}
      {skill.name}
    </div>
  );
}

// phone: a row that slides slowly and softly fades at both edges
function Row({ items, reverse = false }: { items: Skill[]; reverse?: boolean }) {
  // the list is repeated 4 times, and the row slides by one copy so it never jumps
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="-mx-6 overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <motion.div
        className="flex w-max gap-2.5"
        animate={{ x: reverse ? ["-25%", "0%"] : ["0%", "-25%"] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      >
        {loop.map((skill, i) => (
          <Chip key={`${skill.name}-${i}`} skill={skill} />
        ))}
      </motion.div>
    </div>
  );
}

// small orange-dash label above each row
const labelClass =
  "mb-3 flex items-center gap-2.5 text-[12px] tracking-[0.2em] text-muted uppercase before:h-[2px] before:w-[22px] before:bg-accent before:content-['']";

export default function Skills() {
  return (
    <section
      id="skills"
      className="dotted-plain edge-line relative overflow-hidden"
    >
      {/* grid-cols-1 keeps the phone column as wide as the screen, so the long sliding rows cannot push the orbit away */}
      <motion.div
        className="mx-auto grid w-full max-w-[994px] grid-cols-1 gap-10 px-6 py-20 lg:grid-cols-[1fr_520px] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-0 lg:px-0 lg:py-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* title */}
        <div className="lg:col-start-1 lg:row-start-1">
          <h2 className="text-[34px] font-bold leading-none lg:text-[62px]">
            My <span className="text-accent">Skills</span>
          </h2>
          <div className="mt-3 h-[3px] w-[60px] bg-accent lg:w-[90px]" />
          {/* phone only: one short line under the title */}
          <p className="mt-4 text-[15px] text-cardtext lg:hidden">
            The tools I use to design and build.
          </p>
        </div>

        {/* phone orbit (turns slowly) */}
        <PhoneOrbit />

        {/* desktop orbit (same as before, now with Lumion where the "+" slot was) */}
        <div className="relative mx-auto hidden aspect-square lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-6 lg:block lg:w-[520px]">
          {/* the two dashed rings and the soft ring around the middle */}
          <div className="absolute inset-[5%] rounded-full border border-dashed border-white/20" />
          <div className="absolute inset-[26%] rounded-full border border-dashed border-accent/50" />
          <div className="absolute inset-[35%] rounded-full border border-accent/20" />

          {/* the ID in the middle */}
          <div className="absolute left-1/2 top-1/2 flex aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-[radial-gradient(circle,#3a2a12,#14110c)] shadow-[0_0_40px_rgba(255,149,0,0.25)]">
            <span className="text-[40px] font-bold">
              ID<span className="text-accent">.</span>
            </span>
          </div>

          {/* the skill circles */}
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={place(skill.angle, skill.ring)}
            >
              <SkillNode skill={skill} />
            </div>
          ))}
        </div>

        {/* desktop: the legend (same as before) */}
        <div className="hidden lg:col-start-1 lg:row-start-2 lg:block lg:self-center">
          <div className="space-y-3 text-[16px]">
            <p className="flex items-center gap-3">
              <span className="size-2.5 rounded-full bg-[#444]" />
              Outer ring: Web Development
            </p>
            <p className="flex items-center gap-3">
              <span className="size-2.5 rounded-full bg-accent" />
              Inner ring: Architecture
            </p>
          </div>
        </div>

        {/* phone: two sliding rows, web development one way, architecture the other */}
        <div className="space-y-6 lg:hidden">
          <div>
            <p className={labelClass}>Web Development</p>
            <Row items={outerSkills} />
          </div>
          <div>
            <p className={labelClass}>Architecture</p>
            <Row items={innerSkills} reverse />
          </div>
        </div>
      </motion.div>
    </section>
  );
}