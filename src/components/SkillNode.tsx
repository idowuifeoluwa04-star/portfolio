// One round skill circle: dark ball with a white logo, turns orange and grows when you hover or tap
import type { Skill } from "../data/skills";

// small drawn icon for AutoCAD (A) and Revit (R), since they have no simple logo
function BookIcon({ letter }: { letter: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-full">
      <path
        d="M4 3.5A1.5 1.5 0 0 1 5.5 2H20v15H6.5a1.5 1.5 0 0 0 0 3H20v1.5H6.5A2.5 2.5 0 0 1 4 19V3.5z"
        fill="currentColor"
      />
      <text
        x="12"
        y="13.2"
        textAnchor="middle"
        fontSize="9"
        fontWeight="800"
        fill="#17171a"
        fontFamily="Barlow, sans-serif"
      >
        {letter}
      </text>
    </svg>
  );
}

export default function SkillNode({ skill }: { skill: Skill }) {
  // inner ring circles are a little smaller on phone
  const size =
    skill.ring === "inner"
      ? "size-[34px] lg:size-16"
      : "size-[38px] lg:size-16";

  return (
    <div
      className={`group relative flex ${size} cursor-default items-center justify-center rounded-full border border-white/15 bg-linear-to-br from-[#2a2a30] to-[#17171a] text-white shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition duration-300 hover:scale-110 hover:border-accent hover:text-accent`}
    >
      <div className="size-[18px] lg:size-7">
        {skill.letter ? (
          <BookIcon letter={skill.letter} />
        ) : (
          <svg viewBox="0 0 24 24" className="size-full" fill="currentColor">
            <path d={skill.path} />
          </svg>
        )}
      </div>

      {/* name under the circle (desktop only, phone shows chips instead) */}
      <span className="absolute top-full mt-1.5 hidden whitespace-nowrap text-[11px] text-muted lg:block">
        {skill.name}
      </span>
    </div>
  );
}
