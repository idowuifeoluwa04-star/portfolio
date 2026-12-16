// Experience: centered title, then a timeline where the cards swap sides (one column on phone)
// Phone: the orange line draws itself down as you scroll, and each card slides in from the right
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { jobs, experienceIntro } from "../data/experience";
import Button from "../components/Button";

// same dark dotted background as the other sections, with a soft glow near the top
const sectionBg = {
  backgroundColor: "#0f0f0f",
  backgroundImage:
    "radial-gradient(ellipse 50% 22% at 50% 20%, rgba(255,149,0,0.12), rgba(15,15,15,0) 70%), radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
  backgroundSize: "100% 100%, 28px 28px",
};

// true on a phone-sized screen (used so the phone and desktop can animate differently)
function usePhone() {
  const [phone, setPhone] = useState(
    () => window.matchMedia("(max-width: 1023px)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setPhone(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return phone;
}

export default function Experience() {
  const phone = usePhone();

  // phone: how far down the timeline you have scrolled (0 to 1), used to draw the orange line
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      className="edge-line relative overflow-hidden"
      style={sectionBg}
    >
      <div className="mx-auto w-full max-w-[994px] px-6 py-20 lg:px-0 lg:py-24">
        {/* title */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="text-[34px] font-bold leading-none lg:text-[62px]">
            My <span className="text-accent">Experience</span>
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-[60px] bg-accent lg:w-[90px]" />
          <p className="mt-5 text-[17px] italic text-soft lg:text-[24px]">
            {experienceIntro}
          </p>
        </motion.div>

        {/* timeline */}
        <div ref={timelineRef} className="relative mt-12 lg:mt-16">
          {/* phone: a grey track with an orange line that fills as you scroll */}
          <div className="absolute bottom-0 left-[31px] top-[-16px] w-[2px] -translate-x-1/2 bg-white/10 lg:hidden">
            <motion.div
              className="w-full bg-linear-to-b from-accent to-[#ffb347] shadow-[0_0_10px_#ff9500]"
              style={{ height: lineHeight }}
            />
          </div>

          {/* desktop: the orange line in the middle (same as before) */}
          <div className="absolute bottom-0 left-1/2 top-[-16px] hidden w-[2px] -translate-x-1/2 bg-linear-to-b from-transparent via-accent to-transparent lg:block" />

          {jobs.map((job, i) => {
            const onLeft = i % 2 === 0;
            const isNow = job.when.includes("Present");
            return (
              <motion.div
                key={job.role + job.when}
                className="relative mb-6 pl-[54px] lg:mb-0 lg:min-h-[125px] lg:pl-0"
                // phone: slides in from the right, desktop: rises up (same as before)
                initial={{ opacity: 0, x: phone ? 40 : 0, y: phone ? 0 : 24 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                {/* dot on the line: on phone it lights up when its card arrives */}
                <motion.span
                  className={`absolute left-[31px] top-[31px] z-10 flex size-[22px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-[#0f0f0f] lg:left-1/2 lg:top-[63px] lg:size-6 ${
                    isNow
                      ? "shadow-[0_0_18px_rgba(255,149,0,0.9)] lg:shadow-[0_0_12px_rgba(255,149,0,0.5)]"
                      : "shadow-[0_0_12px_rgba(255,149,0,0.5)]"
                  }`}
                  initial={
                    phone ? { borderColor: "rgba(255,255,255,0.25)" } : false
                  }
                  whileInView={{ borderColor: "#ff9500" }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.span
                    className="size-2 rounded-full bg-accent lg:size-2.5"
                    initial={phone ? { scale: 0.3 } : false}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  />
                </motion.span>

                {/* short line from the dot to the card (phone) */}
                <span className="absolute left-[42px] top-[31px] h-px w-3 bg-accent/60 lg:hidden" />

                {/* little line from the card to the dot (desktop) */}
                <span
                  className={`absolute top-[63px] hidden h-px w-[51px] bg-accent/60 lg:block ${
                    onLeft ? "lg:left-[446px]" : "lg:left-[497px]"
                  }`}
                />

                {/* the card */}
                <div
                  className={`card-gradient relative rounded-[18px] p-5 transition duration-300 active:scale-[0.98] lg:w-[446px] lg:px-6 lg:py-5 lg:hover:-translate-y-1 ${
                    onLeft ? "" : "lg:ml-auto"
                  }`}
                >
                  {/* thin orange glow along the top */}
                  <span className="absolute inset-x-6 top-0 h-[2px] bg-linear-to-r from-transparent via-accent to-transparent" />

                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-3">
                    {/* tag, and a glowing NOW badge on phone for the current one */}
                    <div className="mb-3 flex items-center gap-3 lg:order-2 lg:mb-0">
                      <span
                        className={`rounded-full border px-2.5 py-[3px] text-[10px] font-semibold tracking-[0.12em] lg:shrink-0 lg:text-[11px] ${
                          job.tag === "WEB"
                            ? "border-white/25 text-white/80"
                            : "border-accent text-accent"
                        }`}
                      >
                        {job.tag}
                      </span>
                      {isNow && (
                        <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] text-accent lg:hidden">
                          <span className="relative flex size-2">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                            <span className="relative inline-flex size-2 rounded-full bg-accent" />
                          </span>
                          NOW
                        </span>
                      )}
                    </div>

                    <h3 className="text-[18px] font-bold leading-tight lg:order-1 lg:text-[22px]">
                      {job.role}
                    </h3>
                  </div>

                  {/* phone: company, then the date in a small pill */}
                  <p className="mt-2 text-[13px] font-medium text-white/80 lg:hidden">
                    {job.where}
                  </p>
                  <span className="mt-2 inline-flex rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[12px] text-accent lg:hidden">
                    {job.when}
                  </span>

                  {/* desktop: company · date on one line, as in the design */}
                  <p className="mt-1.5 hidden text-[14px] text-accent lg:block">
                    {job.where} · {job.when}
                  </p>

                  <p className="mt-3 text-[13px] leading-relaxed text-cardtext lg:mt-2 lg:text-[14px] lg:leading-snug">
                    {job.line}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* button to the architecture page */}
        <div className="mt-12 flex justify-center lg:mt-14">
          <Button href="/architecture" className="w-full lg:w-[292px]!">
            See my architecture work →
          </Button>
        </div>
      </div>
    </section>
  );
}
