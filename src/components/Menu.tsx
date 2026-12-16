// Full-screen phone menu: opens like a circle growing from the menu button
// Smaller rows with icons, the page you are on is orange
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaTimes } from "react-icons/fa";
import { FiHome, FiUser, FiFolder, FiMail, FiArrowRight } from "react-icons/fi";
import type { ReactNode } from "react";
import IdStamp from "./IdStamp";
import { githubUrl, linkedinUrl, navLinks } from "../data/links";

type Props = {
  open: boolean;
  active: string;
  onClose: () => void;
};

// a small icon for each link
const icons: Record<string, ReactNode> = {
  home: <FiHome />,
  about: <FiUser />,
  projects: <FiFolder />,
  contact: <FiMail />,
};

// the circle starts at the top right, where the menu button is
const closed = "circle(0% at 90% 5%)";
const opened = "circle(150% at 90% 5%)";

export default function Menu({ open, active, onClose }: Props) {
  // stop the page scrolling behind the menu
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="dotted-bg fixed inset-0 z-40 flex flex-col overflow-y-auto px-6 pt-[22px] pb-7 lg:hidden"
          initial={{ clipPath: closed }}
          animate={{ clipPath: opened }}
          exit={{ clipPath: closed }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* top row: logo and close button */}
          <div className="flex items-center justify-between">
            <IdStamp />
            <motion.button
              onClick={onClose}
              aria-label="Close menu"
              whileTap={{ scale: 0.9 }}
              className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-accent text-accent"
            >
              <FaTimes size={14} />
            </motion.button>
          </div>

          {/* the links with numbers and icons, they slide in one after another */}
          <nav className="mt-8">
            {navLinks.map((link, i) => {
              const on = active === link.id;
              return (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.4 }}
                  className={`flex h-[58px] items-center gap-3 border-b border-white/10 ${
                    on ? "text-accent" : "text-white"
                  }`}
                >
                  <span className="w-[22px] text-[12px] text-muted">
                    0{i + 1}
                  </span>
                  <span
                    className={`flex size-8 items-center justify-center rounded-lg text-[16px] ${
                      on ? "bg-accent/15" : "bg-white/5"
                    }`}
                  >
                    {icons[link.id]}
                  </span>
                  <span className="flex-1 text-[24px] font-bold">
                    {link.label}
                  </span>
                  <FiArrowRight className="text-[18px]" />
                </motion.a>
              );
            })}
          </nav>

          {/* bottom: social icons, contact button, copyright */}
          <div className="mt-auto pt-8">
            <p className="text-[12px] tracking-[0.2em] text-muted">FOLLOW ME</p>
            <div className="mt-3 flex gap-3">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/10 bg-[#222126] text-white"
              >
                <FaLinkedinIn size={15} />
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/10 bg-[#222126] text-white"
              >
                <FaGithub size={16} />
              </a>
            </div>

            <a
              href="#contact"
              onClick={onClose}
              className="mt-5 flex h-11 items-center justify-center rounded-full bg-accent text-[16px] font-semibold text-[#111111] shadow-[0_0_24px_rgba(255,149,0,0.35)]"
            >
              Contact Me
            </a>
            <p className="mt-4 text-center text-[12px] text-muted">
              © {new Date().getFullYear()} Idowu Ifeoluwa
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
