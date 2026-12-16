// "Follow Me" with LinkedIn and GitHub: round icons on phone, a vertical strip on desktop
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { githubUrl, linkedinUrl } from "../data/links";

// round dark button on phone, plain icon on desktop
const iconClass =
  "flex h-[33px] w-[33px] items-center justify-center rounded-full border border-white/10 bg-[#222126] text-white transition-colors hover:text-accent lg:h-auto lg:w-auto lg:border-0 lg:bg-transparent lg:text-[#bdbdbd]";

export default function FollowRail() {
  return (
    <div className="absolute top-[86px] right-[10px] z-20 flex flex-col items-center gap-[10px] lg:top-auto lg:right-[38px] lg:bottom-[130px] lg:gap-4">
      {/* desktop only: vertical text and a thin orange line */}
      <p className="hidden text-[16px] tracking-[0.2em] text-[#bdbdbd] [writing-mode:vertical-rl] lg:block">
        Follow Me
      </p>
      <span className="hidden h-[50px] w-[2px] bg-accent lg:block" />

      <a
        href={linkedinUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className={iconClass}
      >
        <FaLinkedinIn className="text-[15px] lg:text-[20px]" />
      </a>
      <a
        href={githubUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className={iconClass}
      >
        <FaGithub className="text-[16px] lg:text-[20px]" />
      </a>
    </div>
  );
}
