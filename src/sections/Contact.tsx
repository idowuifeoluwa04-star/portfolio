// Contact: email and WhatsApp cards, social icons and the footer line, inside the orange frame
// Phone: big tap-able cards with an arrow button. Desktop: the same two cards as before
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { FiMail, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp, FaGithub, FaLinkedinIn } from "react-icons/fa";
import Frame from "../components/Frame";
import { contactIntro, contactCards } from "../data/contact";
import { githubUrl, linkedinUrl } from "../data/links";

// glow at the top and faint dots, same as the other sections
const panelBg = {
  backgroundColor: "#0f0f0f",
  backgroundImage:
    "radial-gradient(ellipse 50% 28% at 50% 14%, rgba(255,149,0,0.14), rgba(15,15,15,0) 70%), radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
  backgroundSize: "100% 100%, 28px 28px",
};

const icons: Record<string, ReactNode> = {
  email: <FiMail />,
  whatsapp: <FaWhatsapp />,
};

// lets a long email break nicely before the @ instead of in the middle of a word
function Detail({ text }: { text: string }) {
  const at = text.indexOf("@");
  if (at < 1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <wbr />
      {text.slice(at)}
    </>
  );
}

export default function Contact() {
  return (
    <Frame id="contact" grow>
      <div className="flex flex-1 flex-col justify-center" style={panelBg}>
        <motion.div
          className="mx-auto w-full max-w-[994px] px-5 py-16 lg:px-0 lg:py-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* title */}
          <div className="text-center">
            <h2 className="text-[38px] font-bold leading-none lg:text-[62px]">
              Contact <span className="text-accent">Me</span>
            </h2>
            <div className="mx-auto mt-3 h-[3px] w-[60px] bg-accent lg:w-[90px]" />
            <p className="mt-5 text-[17px] italic text-soft lg:text-[24px]">
              {contactIntro}
            </p>
          </div>

          {/* phone only: two big cards, the whole card can be tapped */}
          <div className="mt-10 flex flex-col gap-4 lg:hidden">
            {contactCards.map((card, i) => (
              <motion.a
                key={card.key}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noreferrer" : undefined}
                aria-label={`${card.title}: ${card.detail}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
                whileTap={{ scale: 0.97 }}
                className="card-gradient relative flex items-center gap-4 rounded-[24px] p-5"
              >
                {/* thin orange glow along the top */}
                <span className="absolute inset-x-8 top-0 h-[2px] bg-linear-to-r from-transparent via-accent to-transparent" />

                <span className="flex size-[58px] shrink-0 items-center justify-center rounded-full border-2 border-accent bg-[#0f0f0f] text-[24px] shadow-[0_0_20px_rgba(255,149,0,0.35)]">
                  {icons[card.key]}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[20px] font-bold leading-tight">
                    {card.title}
                  </span>
                  <span className="mt-1 block break-words text-[14px] leading-snug text-muted">
                    <Detail text={card.detail} />
                  </span>
                </span>

                {/* orange arrow button */}
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-[22px] text-[#111] shadow-[0_0_18px_rgba(255,149,0,0.4)]">
                  <FiArrowUpRight />
                </span>
              </motion.a>
            ))}
          </div>

          {/* desktop only: the original cards */}
          <div className="mt-12 hidden lg:flex lg:flex-row lg:justify-center lg:gap-8">
            {contactCards.map((card) => (
              <div
                key={card.key}
                className="card-gradient relative rounded-[22px] p-5 transition duration-300 lg:w-[310px] lg:px-6 lg:py-7 lg:hover:-translate-y-1"
              >
                {/* thin orange glow along the top */}
                <span className="absolute inset-x-6 top-0 h-[2px] bg-linear-to-r from-transparent via-accent to-transparent" />

                <div className="flex items-center gap-4 lg:flex-col lg:gap-0 lg:text-center">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-[#0f0f0f] text-[20px] shadow-[0_0_20px_rgba(255,149,0,0.35)] lg:size-[84px] lg:text-[32px]">
                    {icons[card.key]}
                  </span>
                  <div className="min-w-0 lg:mt-4">
                    <h3 className="text-[18px] font-bold lg:text-[22px]">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 break-words text-[13px] text-muted lg:mt-1 lg:text-[14px]">
                      {card.detail}
                    </p>
                  </div>
                </div>

                <div className="mt-4 lg:text-center">
                  <a
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noreferrer" : undefined}
                    className="flex h-10 items-center justify-center rounded-full bg-accent text-[15px] font-semibold text-[#111] shadow-[0_0_18px_rgba(255,149,0,0.4)] transition active:scale-[0.97] lg:inline-flex lg:h-9 lg:px-6 lg:text-[14px]"
                  >
                    {card.action}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* find me on */}
          <div className="mt-10 flex flex-col items-center gap-4 lg:mt-12 lg:flex-row lg:justify-center">
            <div className="flex items-center gap-4">
              <span className="h-px w-9 bg-white/20 lg:w-[60px]" />
              <span className="text-[15px] text-cardtext lg:text-[16px]">
                Find me on
              </span>
              <span className="h-px w-9 bg-white/20 lg:hidden" />
            </div>
            <div className="flex gap-5 lg:gap-4">
              <motion.a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                whileTap={{ scale: 0.9 }}
                className="flex size-[52px] items-center justify-center rounded-full border border-white/10 bg-[#17171a] text-[22px] text-white transition hover:text-accent lg:size-12"
              >
                <FaGithub />
              </motion.a>
              <motion.a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                whileTap={{ scale: 0.9 }}
                className="flex size-[52px] items-center justify-center rounded-full border border-white/10 bg-[#17171a] text-[20px] text-white transition hover:text-accent lg:size-12"
              >
                <FaLinkedinIn />
              </motion.a>
            </div>
            <span className="hidden h-px w-[60px] bg-white/20 lg:block" />
          </div>

          {/* footer line */}
          <p className="mt-10 text-center text-[13px] text-muted lg:mt-12 lg:text-[12px]">
            © {new Date().getFullYear()} Idowu Ifeoluwa
          </p>
        </motion.div>
      </div>
    </Frame>
  );
}
