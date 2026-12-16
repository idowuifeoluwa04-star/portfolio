// Top bar: ID logo on the left, links on the right (menu button on phone).
// Stays at the top while scrolling and turns into a small floating pill.
import { useEffect, useState } from "react";
import IdStamp from "./IdStamp";

// the four links, each one jumps to a section on the page
const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

type Props = {
  active: string;
  onMenu: () => void;
};

export default function Navbar({ active, onMenu }: Props) {
  // true once the page has been scrolled a little
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 px-4 lg:px-6">
      <div
        className={`pointer-events-auto mx-auto flex w-full items-center justify-between transition-all duration-300 ${
          scrolled
            ? "mt-3 max-w-[780px] rounded-full border border-white/10 bg-[#0d0d0d]/70 px-3 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:px-4"
            : "max-w-[994px] px-2 pt-[22px] lg:px-0 lg:pt-[55px]"
        }`}
      >
        <IdStamp />

        {/* links: desktop only */}
        <nav
          className={`hidden items-center transition-all duration-300 lg:flex ${
            scrolled ? "gap-1" : "gap-[45px]"
          }`}
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`rounded-full font-medium transition-all duration-300 hover:text-accent ${
                scrolled ? "px-4 py-1.5 text-[17px]" : "text-[22px]"
              } ${
                active === link.id
                  ? scrolled
                    ? "bg-white/10 text-accent"
                    : "text-accent"
                  : "text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* menu button: phone only */}
        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="flex h-10 w-10 flex-col items-end justify-center gap-[6px] lg:hidden"
        >
          <span className="h-[2px] w-[22px] bg-white" />
          <span className="h-[2px] w-3 bg-accent" />
          <span className="h-[2px] w-[22px] bg-white" />
        </button>
      </div>
    </header>
  );
}
