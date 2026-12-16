// Projects: big heading, then cards. Desktop: hover a card to raise it. Phone: swipe through them.
// Phone: big cards, the middle one is raised, with a counter, dots and arrows underneath
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { projects, projectsIntro } from "../data/projects";

// same dark dotted background as the other sections, with a soft glow near the top
const sectionBg = {
  backgroundColor: "#0f0f0f",
  backgroundImage:
    "radial-gradient(ellipse 50% 22% at 50% 18%, rgba(255,149,0,0.12), rgba(15,15,15,0) 70%), radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
  backgroundSize: "100% 100%, 28px 28px",
};

export default function Projects() {
  const [active, setActive] = useState(0); // which card is the raised one
  const track = useRef<HTMLDivElement>(null);

  // how far one card is from the next when scrolling
  const getStep = () => {
    const first = track.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 16 : 0;
  };

  // phone: find out which card is in the middle while swiping
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const step = getStep();
    if (!step) return;
    setActive(Math.min(projects.length - 1, Math.round(el.scrollLeft / step)));
  };

  // phone: the arrow buttons slide to a card
  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(projects.length - 1, i));
    el.scrollTo({ left: next * getStep(), behavior: "smooth" });
    setActive(next);
  };

  return (
    <section
      id="projects"
      className="edge-line relative overflow-hidden"
      style={sectionBg}
    >
      <motion.div
        className="mx-auto w-full max-w-[994px] px-6 py-20 lg:px-0 lg:py-28"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* heading */}
        <div className="text-center">
          <h2>
            <span className="block text-[24px] font-medium italic text-soft lg:text-[46px]">
              Explore my
            </span>
            <span className="block text-[43px] font-extrabold leading-none lg:text-[88px]">
              Portfolio
            </span>
          </h2>
          <p className="mt-4 text-[14px] text-muted lg:mt-5 lg:text-[18px]">
            {projectsIntro}
          </p>
        </div>

        {/* cards */}
        <div
          ref={track}
          onScroll={onScroll}
          className="-mx-6 mt-12 flex snap-x snap-mandatory items-center gap-4 overflow-x-auto px-[11%] py-6 [scrollbar-width:none] lg:mx-0 lg:mt-16 lg:justify-center lg:gap-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project, i) => {
            const on = i === active;
            return (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`relative block h-[380px] w-[78%] shrink-0 snap-center overflow-hidden rounded-[24px] bg-linear-to-br transition-all duration-500 lg:not-first:-ml-3 lg:rounded-[20px] ${
                  on
                    ? "z-10 border-2 border-accent from-[#3a2a14] to-[#1a1a1a] shadow-[0_14px_40px_rgba(255,149,0,0.2)] lg:h-[260px] lg:w-[280px] lg:-translate-y-1 lg:shadow-[0_0_40px_rgba(255,149,0,0.25)]"
                    : "scale-[0.93] border border-accent/40 from-[#26252b] to-[#151517] opacity-70 lg:h-[220px] lg:w-[270px] lg:translate-y-1 lg:scale-100 lg:opacity-100"
                }`}
              >
                {/* screenshot of the live site */}
                <img
                  src={project.image}
                  alt={`${project.name} website`}
                  loading="lazy"
                  className={`absolute inset-0 size-full object-cover object-top transition duration-300 ${
                    on ? "opacity-90" : "opacity-50"
                  }`}
                />
                {/* dark fade so the words are easy to read */}
                <span className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                  <p
                    className={`text-[11px] font-semibold tracking-[0.2em] lg:text-[12px] ${
                      on ? "text-accent" : "text-white/60"
                    }`}
                  >
                    {on ? "LIVE PROJECT" : "PROJECT"}
                  </p>
                  <h3
                    className={`mt-1 font-extrabold leading-tight ${
                      on
                        ? "text-[28px] lg:text-[26px]"
                        : "text-[20px] lg:text-[18px]"
                    }`}
                  >
                    {project.name}
                  </h3>
                  {on && (
                    <span className="mt-3 inline-flex h-10 items-center rounded-full bg-accent px-5 text-[14px] font-semibold text-[#111] lg:hidden">
                      Open live site ↗
                    </span>
                  )}
                </div>
              </a>
            );
          })}
        </div>

        {/* phone only: counter on the left, dots in the middle, arrows on the right */}
        <div className="mt-2 flex items-center justify-between lg:hidden">
          <p className="text-[14px] text-muted">
            <span className="text-[20px] font-bold text-white">
              {String(active + 1).padStart(2, "0")}
            </span>{" "}
            / {String(projects.length).padStart(2, "0")}
          </p>

          <div className="flex gap-2">
            {projects.map((project, i) => (
              <span
                key={project.name}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-[26px] bg-accent" : "w-2 bg-white/25"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-2.5">
            <motion.button
              type="button"
              aria-label="Previous project"
              whileTap={{ scale: 0.88 }}
              onClick={() => goTo(active - 1)}
              className="grid size-[46px] place-items-center rounded-full border-[1.5px] border-accent/60 text-accent"
            >
              <FiChevronLeft size={22} />
            </motion.button>
            <motion.button
              type="button"
              aria-label="Next project"
              whileTap={{ scale: 0.88 }}
              onClick={() => goTo(active + 1)}
              className="grid size-[46px] place-items-center rounded-full border-[1.5px] border-accent/60 text-accent"
            >
              <FiChevronRight size={22} />
            </motion.button>
          </div>
        </div>
        <p className="mt-5 text-center text-[13px] text-muted lg:hidden">
          Swipe to see more · tap a card to open it
        </p>
      </motion.div>
    </section>
  );
}
