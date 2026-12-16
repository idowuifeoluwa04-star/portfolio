// About: on desktop it is your photo card with text, cards and buttons (same as before)
// On phone it is a profile card, an Architecture / Web Development switch, and a journey line
import { Link } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  siNodedotjs,
  siReact,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import { FiArrowRight } from "react-icons/fi";
import me from "../assets/me.jpg";
import { about, hero } from "../data/content";
import SectionTitle from "../components/SectionTitle";
import Card from "../components/Card";
import Button from "../components/Button";

// your journey, shown as a line on phone
const journey = [
  { year: "2020", text: "Started Architecture" },
  { year: "2024", text: "BSc & ARCON" },
  { year: "2026", text: "Web Development" },
];

// tools shown as small tiles under each tab
const archTools = [
  { mark: "A", name: "AutoCAD" },
  { mark: "R", name: "Revit" },
  { mark: "L", name: "Lumion" },
];
const webTools = [
  { icon: siReact, name: "React", color: "#61DAFB" },
  { icon: siTypescript, name: "TypeScript", color: "#3b8eea" },
  { icon: siTailwindcss, name: "Tailwind", color: "#06B6D4" },
  { icon: siNodedotjs, name: "Node.js", color: "#5FA04E" },
];

// the look of the button under the card
const cardButtonClass =
  "mt-[18px] flex h-[50px] items-center justify-between rounded-full border-[1.5px] border-accent/60 pr-2 pl-5 text-[16px] font-semibold text-accent";

// the lines of the little code window (Web Development tab)
function CodeWindow() {
  const lines = [
    <>
      <span className="text-accent">const</span>{" "}
      <span className="text-white">developer</span>{" "}
      <span className="text-muted">= {"{"}</span>
    </>,
    <>
      <span className="pl-4 text-white">name</span>
      <span className="text-muted">:</span>{" "}
      <span className="text-[#ffc266]">"{hero.name}"</span>
      <span className="text-muted">,</span>
    </>,
    <>
      <span className="pl-4 text-white">stack</span>
      <span className="text-muted">:</span>{" "}
      <span className="text-[#ffc266]">"React + TypeScript"</span>
      <span className="text-muted">,</span>
    </>,
    <>
      <span className="pl-4 text-white">builds</span>
      <span className="text-muted">:</span>{" "}
      <span className="text-[#ffc266]">"fast, clean apps"</span>
      <span className="text-muted">,</span>
    </>,
    <>
      <span className="pl-4 text-white">live</span>
      <span className="text-muted">:</span>{" "}
      <span className="text-accent">true</span>
      <span className="text-muted">,</span>
    </>,
    <>
      <span className="text-muted">{"}"}</span>
      <motion.span
        className="ml-0.5 inline-block h-[14px] w-[7px] translate-y-[2px] bg-accent"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
      />
    </>,
  ];

  return (
    <div className="-mx-1 mb-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0f]">
      {/* top bar of the code window */}
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#161618] px-3.5 py-2.5">
        <span className="size-[9px] rounded-full bg-accent" />
        <span className="size-[9px] rounded-full bg-[#3a3a3e]" />
        <span className="size-[9px] rounded-full bg-[#3a3a3e]" />
        <span className="ml-2 font-mono text-[12px] text-muted">idowu.tsx</span>
      </div>
      {/* the lines slide in one after the other */}
      <div className="px-4 py-3.5 font-mono text-[12.5px] leading-[1.75] text-[#c9c9c9]">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.1 + i * 0.2,
              ease: "easeOut",
            }}
          >
            {line}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// the blueprint (Architecture tab): a floor plan that draws itself on a grid
function Blueprint() {
  const draw = {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 2.2, ease: "easeInOut" as const, delay: 0.15 },
  };
  const line = {
    fill: "none",
    stroke: "#ff9500",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <div
      className="-mx-1 mb-5 overflow-hidden rounded-2xl border border-white/10 p-2.5"
      style={{
        backgroundColor: "#0c1116",
        backgroundImage:
          "linear-gradient(rgba(255,149,0,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(255,149,0,.10) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <svg viewBox="0 0 300 150" className="block h-auto w-full">
        {/* outer walls, inner walls and the door */}
        <motion.path d="M60 32H240V122H60Z" {...line} {...draw} />
        <motion.path
          d="M60 78H150M150 32V78M150 78V122M200 78H240M200 78V122"
          {...line}
          {...draw}
        />
        <motion.path d="M120 122A22 22 0 0 1 142 100" {...line} {...draw} />
        {/* measurements fade in at the end */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
        >
          <path
            d="M60 16H240M60 11V21M240 11V21M262 32V122M257 32H267M257 122H267"
            fill="none"
            stroke="#ffb347"
            strokeWidth={0.9}
          />
          <text
            x="136"
            y="12"
            fill="#ffb347"
            fontSize="10"
            fontFamily="monospace"
          >
            12.0 m
          </text>
          <text
            x="268"
            y="80"
            fill="#ffb347"
            fontSize="10"
            fontFamily="monospace"
          >
            8.5
          </text>
        </motion.g>
      </svg>
    </div>
  );
}

// phone version of the About content
function PhoneAbout() {
  // 0 = Architecture tab, 1 = Web Development tab
  const [tab, setTab] = useState(0);

  // your own texts from content.ts (found by their titles)
  const archCard =
    about.cards.find((c) => /arch/i.test(c.title)) ?? about.cards[0];
  const webCard =
    about.cards.find((c) => /web/i.test(c.title)) ?? about.cards[1];
  const card = tab === 0 ? archCard : webCard;

  return (
    <div className="mt-6">
      {/* small profile card: round photo with a slowly turning dashed ring */}
      <div className="flex items-center gap-4 rounded-[22px] border border-white/10 bg-linear-to-br from-[#1b1b1e] to-[#121214] p-4">
        <div className="relative size-[84px] shrink-0 p-[5px]">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-dashed border-accent"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          <img
            src={me}
            alt={hero.name}
            width={84}
            height={84}
            loading="lazy"
            className="size-full rounded-full object-cover object-[46%_10%]"
          />
        </div>
        <div>
          <p className="text-[20px] font-bold">{hero.name}</p>
          <p className="mt-0.5 text-[14px] text-accent">{hero.title}</p>
          <p className="mt-1 text-[13px] text-muted">Lagos, Nigeria</p>
        </div>
      </div>

      {/* the switch: the orange pill slides to the tab you tap */}
      <div className="relative mt-5 grid grid-cols-2 rounded-full border border-white/10 bg-[#141416] p-[5px]">
        <motion.span
          className="absolute top-[5px] bottom-[5px] left-[5px] w-[calc(50%-5px)] rounded-full bg-linear-to-r from-[#ffa31a] to-[#ff8a00] shadow-[0_6px_18px_rgba(255,149,0,0.3)]"
          animate={{ x: tab === 0 ? "0%" : "100%" }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
        {["Architecture", "Web Development"].map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setTab(i)}
            className={`relative z-10 h-[46px] rounded-full text-[15px] font-semibold transition-colors duration-300 ${
              tab === i ? "text-[#111111]" : "text-cardtext"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* the card under the switch: picture, text, tool tiles and a button */}
      <div className="mt-3.5 min-h-[520px] rounded-[22px] border border-white/10 bg-linear-to-br from-[#1b1b1e] to-[#121214] p-[22px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {tab === 0 ? <Blueprint /> : <CodeWindow />}

            <h3 className="text-[22px] font-bold">{card.title}</h3>
            <p className="mt-2 text-[15px] leading-[1.55] text-cardtext">
              {card.text}
            </p>

            {/* tool tiles pop in one after the other */}
            <div
              className={`mt-4 grid gap-2.5 ${
                tab === 0 ? "grid-cols-3" : "grid-cols-4"
              }`}
            >
              {tab === 0
                ? archTools.map((t, i) => (
                    <motion.div
                      key={t.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                      className="flex flex-col items-center gap-1.5 rounded-[14px] border border-white/10 bg-white/[0.045] px-1 pt-3 pb-2.5 text-[11.5px] text-cardtext"
                    >
                      <span className="text-[20px] leading-[26px] font-bold text-accent">
                        {t.mark}
                      </span>
                      {t.name}
                    </motion.div>
                  ))
                : webTools.map((t, i) => (
                    <motion.div
                      key={t.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                      className="flex flex-col items-center gap-1.5 rounded-[14px] border border-white/10 bg-white/[0.045] px-1 pt-3 pb-2.5 text-[11.5px] text-cardtext"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="size-[26px]"
                        fill={t.color}
                      >
                        <path d={t.icon.path} />
                      </svg>
                      {t.name}
                    </motion.div>
                  ))}
            </div>

            {/* the button changes with the tab: Architecture opens its page, Web Development goes to Projects */}
            {tab === 0 ? (
              <motion.div whileTap={{ scale: 0.97 }}>
                <Link to="/architecture" className={cardButtonClass}>
                  View my architecture work
                  <span className="grid size-9 place-items-center rounded-full bg-accent text-[#111111]">
                    <FiArrowRight size={18} />
                  </span>
                </Link>
              </motion.div>
            ) : (
              <motion.a
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className={cardButtonClass}
              >
                View my projects
                <span className="grid size-9 place-items-center rounded-full bg-accent text-[#111111]">
                  <FiArrowRight size={18} />
                </span>
              </motion.a>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* journey line: draws itself across when you scroll to it */}
      <div className="relative mt-7 grid grid-cols-3 pt-[26px]">
        <div className="absolute top-[6px] right-[16.6%] left-[16.6%] h-[2px] bg-[#26262a]">
          <motion.div
            className="h-full bg-accent shadow-[0_0_8px_#ff9500]"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 1.6, ease: "easeOut", delay: 0.3 }}
          />
        </div>
        {journey.map((j) => (
          <div key={j.year} className="relative text-center">
            <span className="absolute -top-[26px] left-1/2 size-[14px] -translate-x-1/2 rounded-full border-2 border-accent bg-[#101010] shadow-[0_0_10px_rgba(255,149,0,0.6)]" />
            <p className="text-[22px] font-bold text-accent">{j.year}</p>
            <p className="mt-0.5 px-1 text-[13px] text-cardtext">{j.text}</p>
          </div>
        ))}
      </div>

      {/* only Contact Me here, the View buttons live inside the card above */}
      <Button href="#contact" className="mt-6 w-full">
        Contact Me
      </Button>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="dotted-bg edge-line relative overflow-hidden lg:min-h-screen"
    >
      {/* the hero's edge colour fading into this section, so there is no hard line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-24 bg-linear-to-b from-frame to-transparent" />

      {/* everything slides up gently when it comes into view */}
      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-[994px] gap-10 px-6 pt-[110px] pb-16 lg:grid-cols-[260px_1fr] lg:items-center lg:gap-16 lg:px-0 lg:pt-[110px] lg:pb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* desktop only: photo card on the left (phone has the small round photo instead) */}
        <div className="card-gradient mx-auto hidden w-[200px] overflow-hidden rounded-3xl lg:mx-auto lg:block lg:w-full">
          <img
            src={me}
            alt="Idowu Ifeoluwa"
            width={720}
            height={812}
            loading="lazy"
            className="block h-auto w-full"
          />
        </div>

        {/* text side */}
        <div>
          <SectionTitle
            first={about.title.first}
            last={about.title.last}
            line={about.line}
          />

          {/* phone version */}
          <div className="lg:hidden">
            <PhoneAbout />
          </div>

          {/* desktop version (same as before) */}
          <div className="hidden lg:block">
            <div className="mt-5 max-w-[560px] space-y-4 lg:mt-6">
              {about.stories.map((story) => (
                <p
                  key={story}
                  className="text-[14px] leading-[1.55] text-muted"
                >
                  {story}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-[14px] lg:mt-10 lg:grid-cols-2 lg:gap-5">
              {about.cards.map((card) => (
                <Card key={card.title} title={card.title}>
                  {card.text}
                </Card>
              ))}
            </div>

            <div className="mt-6 flex gap-3 lg:mt-9 lg:gap-5">
              <Button href="#contact" className="flex-1 lg:flex-none">
                Contact Me
              </Button>
              <Button
                href="#projects"
                variant="secondary"
                className="flex-1 lg:flex-none"
              >
                View Projects
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
