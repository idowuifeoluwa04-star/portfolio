// The three shortcuts (Skills, Architecture, Experience): one dark box on desktop, three tiles on phone
// A link to another page (starts with "/") uses Link so the site does not reload
import { Link } from "react-router-dom";
import { FiBriefcase, FiGlobe, FiHome } from "react-icons/fi";
import { shortcuts } from "../data/content";

// one icon for each shortcut, in the same order
const icons = [FiGlobe, FiHome, FiBriefcase];

type Props = {
  variant: "phone" | "desktop";
};

export default function ShortcutTiles({ variant }: Props) {
  const isPhone = variant === "phone";

  return (
    <div
      className={
        isPhone
          ? "mt-4 flex gap-[10px] lg:hidden"
          : "absolute bottom-0 left-0 z-10 hidden h-36 w-[515px] items-center gap-[100px] bg-[#222126] pl-[74px] lg:flex"
      }
    >
      {shortcuts.map((item, i) => {
        const Icon = icons[i];
        const className = isPhone
          ? "flex h-[70px] flex-1 flex-col items-center justify-center gap-[6px] rounded-2xl bg-[#222126] text-[13px] font-medium active:scale-95"
          : "flex flex-col items-center gap-3 text-[13px] font-medium transition-colors hover:text-accent";
        const inside = (
          <>
            <Icon className="text-[24px] text-accent" />
            {item.label}
          </>
        );

        return item.href.startsWith("/") ? (
          <Link key={item.label} to={item.href} className={className}>
            {inside}
          </Link>
        ) : (
          <a key={item.label} href={item.href} className={className}>
            {inside}
          </a>
        );
      })}
    </div>
  );
}
