// Hero: photo, name, title, description, buttons, shortcuts and social icons, with a gentle entrance
// Phone: the photo sits behind everything and the text, button and tiles sit on top of it
// Desktop: stays exactly the same as before
import { Link } from "react-router-dom";
import { Fragment, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  FiArrowRight,
  FiBriefcase,
  FiChevronsDown,
  FiGlobe,
  FiHome,
} from "react-icons/fi";
import me from "../assets/me.jpg";
import { hero } from "../data/content";
import Frame from "../components/Frame";
import ShortcutTiles from "../components/ShortcutTiles";
import FollowRail from "../components/FollowRail";

type Props = {
  ready: boolean;
};

// the three phone tiles (check these links match your section ids)
const phoneTiles = [
  { label: "Skills", href: "#skills", icon: <FiGlobe size={18} /> },
  { label: "Architecture", href: "/architecture", icon: <FiHome size={18} /> },
  { label: "Experience", href: "#experience", icon: <FiBriefcase size={18} /> },
];

// the look of one phone tile
const tileClass =
  "flex h-[80px] flex-col items-center justify-center gap-2 rounded-[18px] border border-white/10 bg-white/[0.06] text-[13px] font-medium backdrop-blur-md";

// very light film grain over the phone hero (it is just a tiny image made in code)
const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

// the text block: each piece rises in, one after the other
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// the name: letters pop in quickly, one by one
const nameBox: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};

const letter: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Hero({ ready }: Props) {
  // animations always play, for every visitor
  const reduce = false;
  const words = hero.name.split(" ");

  // are we on a phone-sized screen? (used for the photo zoom and the scroll movement)
  const [phone, setPhone] = useState(
    () => window.matchMedia("(max-width: 1023px)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setPhone(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // phone only: the photo moves a little slower than the page when you scroll
  const { scrollY } = useScroll();
  const photoShift = useTransform(scrollY, [0, 700], [0, 175]);

  return (
    <Frame id="home">
      {/* photo: on phone it is bigger and sits behind everything, it fades into the background */}
      <motion.div
        className="absolute inset-x-0 top-[80px] overflow-hidden lg:inset-x-auto lg:top-auto lg:right-[5%] lg:bottom-0 lg:w-[40%] lg:overflow-visible"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: ready || reduce ? 1 : 0 }}
        transition={{ duration: 0.9 }}
      >
        <motion.div style={{ y: phone ? photoShift : 0 }}>
          {/* on phone the photo slowly zooms in once */}
          <motion.img
            src={me}
            alt="Idowu Ifeoluwa"
            width={720}
            height={812}
            fetchPriority="high"
            className="ml-[-3%] block h-auto w-[118%] max-w-none lg:ml-0 lg:w-full lg:max-w-full"
            initial={reduce ? false : { scale: phone ? 1.2 : 1 }}
            animate={
              ready || reduce ? { scale: 1 } : { scale: phone ? 1.2 : 1 }
            }
            transition={{ duration: 2.4, ease: [0.2, 0.7, 0.2, 1] }}
          />
          {/* phone: dark fade at the bottom so the text is easy to read */}
          <div className="absolute inset-0 bg-linear-to-t from-panel via-panel/60 via-35% to-transparent to-75% lg:hidden" />
          {/* desktop: fade on the left side (same as before) */}
          <div className="absolute inset-0 hidden bg-linear-to-r from-panel via-transparent to-transparent to-30% lg:block" />
          <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-panel to-transparent" />
        </motion.div>
      </motion.div>

      {/* phone only: very light film grain */}
      <div
        className="pointer-events-none absolute inset-0 z-[5] opacity-[0.07] mix-blend-overlay lg:hidden"
        style={{ backgroundImage: grain }}
      />

      {/* social icons on the right */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: ready || reduce ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <FollowRail />
      </motion.div>

      {/* text block */}
      <motion.div
        className="relative z-10 mx-auto flex h-full w-full max-w-[994px] flex-col justify-end px-[10px] pb-[54px] lg:justify-center lg:px-0 lg:pb-0"
        variants={container}
        initial={reduce ? false : "hidden"}
        animate={ready || reduce ? "show" : "hidden"}
      >
        {/* phone: small spaced greeting with an orange dash, desktop: normal text */}
        <motion.p
          variants={item}
          className="flex items-center gap-2.5 text-[12px] font-medium tracking-[0.2em] text-[#cfcfcf] uppercase before:h-[2px] before:w-[26px] before:rounded-full before:bg-accent before:content-[''] lg:block lg:text-[17px] lg:tracking-normal lg:text-inherit lg:normal-case lg:before:hidden"
        >
          {hero.greeting}
        </motion.p>

        {/* the name, split into letters */}
        <motion.h1
          variants={nameBox}
          aria-label={hero.name}
          className="mt-2 text-[40px] leading-[1.05] font-bold tracking-[-0.02em] lg:mt-1 lg:text-[62px] lg:leading-[1.1] lg:tracking-normal"
        >
          {words.map((word, w) => (
            <Fragment key={w}>
              <span
                aria-hidden="true"
                className="inline-block whitespace-nowrap"
              >
                {word.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    variants={letter}
                    className="inline-block"
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              {w < words.length - 1 && " "}
            </Fragment>
          ))}
        </motion.h1>

        {/* phone: the title sits in an orange outlined pill, desktop: plain orange text */}
        <motion.p
          variants={item}
          className="mt-2.5 self-start rounded-full border border-accent/50 bg-accent/10 px-3.5 py-1.5 text-[14px] font-medium text-[#ffa31a] lg:mt-1 lg:self-auto lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:text-[28px] lg:text-accent"
        >
          {hero.title}
        </motion.p>

        {/* on very short phones the description hides so it never covers the face */}
        <motion.p
          variants={item}
          className="mt-3 max-w-[460px] text-[14px] leading-snug text-cardtext lg:text-muted [@media(max-height:720px)_and_(max-width:1023px)]:hidden"
        >
          {hero.description}
        </motion.p>

        {/* phone button: orange, with a dark round arrow on the right */}
        <motion.a
          variants={item}
          whileTap={{ scale: 0.96 }}
          href="#projects"
          className="mt-5 flex h-[58px] w-full items-center justify-between rounded-full bg-linear-to-r from-[#ffa31a] to-[#ff8a00] pr-2 pl-[26px] text-[18px] font-semibold text-[#111111] shadow-[0_8px_28px_rgba(255,149,0,0.38)] lg:hidden"
        >
          View Projects
          <span className="grid h-[44px] w-[44px] place-items-center rounded-full bg-[#111111] text-accent">
            <FiArrowRight size={22} />
          </span>
        </motion.a>

        {/* desktop button (same as before) */}
        <motion.a
          variants={item}
          href="#projects"
          className="hidden h-[50px] w-[198px] items-center justify-center rounded-full bg-accent text-[20px] font-semibold text-[#111111] shadow-[0_0_24px_rgba(255,149,0,0.35)] lg:mt-8 lg:flex"
        >
          View Projects →
        </motion.a>

        {/* phone tiles: frosted glass, icon in an orange circle, they press in when tapped */}
        <motion.div
          variants={item}
          className="mt-3 grid grid-cols-3 gap-2.5 lg:hidden"
        >
          {phoneTiles.map((t) => {
            const inside = (
              <>
                <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-accent/15 text-accent">
                  {t.icon}
                </span>
                {t.label}
              </>
            );

            // a link to another page uses Link (no reload), a link to a section uses a normal anchor
            return t.href.startsWith("/") ? (
              <motion.div key={t.label} whileTap={{ scale: 0.93 }}>
                <Link to={t.href} className={tileClass}>
                  {inside}
                </Link>
              </motion.div>
            ) : (
              <motion.a
                key={t.label}
                href={t.href}
                whileTap={{ scale: 0.93 }}
                className={tileClass}
              >
                {inside}
              </motion.a>
            );
          })}
        </motion.div>
      </motion.div>

      {/* phone only: scroll down hint at the bottom */}
      <motion.a
        href="#about"
        className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-2.5 text-[10px] tracking-[0.3em] text-muted lg:hidden"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: ready || reduce ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 1.8 }}
      >
        <span className="relative h-[28px] w-[18px] rounded-full border-[1.6px] border-accent">
          <motion.span
            className="absolute top-[5px] left-[calc(50%-1.5px)] h-[6px] w-[3px] rounded-full bg-accent"
            animate={{ y: [0, 10], opacity: [0, 1, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.3, 1],
            }}
          />
        </span>
        SCROLL
        <motion.span
          className="text-accent"
          animate={{ y: [0, 4, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiChevronsDown size={16} />
        </motion.span>
      </motion.a>

      {/* desktop box in the bottom-left corner */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: ready || reduce ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <ShortcutTiles variant="desktop" />
      </motion.div>
    </Frame>
  );
}
