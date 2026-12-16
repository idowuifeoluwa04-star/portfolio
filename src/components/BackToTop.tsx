// Round button in the bottom right corner that scrolls back to the top. Shows after you scroll down.
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  // show it once the page is scrolled past the first screen
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          key="back-to-top"
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ duration: 0.25 }}
          className="fixed right-5 bottom-5 z-20 flex size-11 items-center justify-center rounded-full border-2 border-accent bg-[#0d0d0d]/80 text-[20px] text-accent shadow-[0_0_20px_rgba(255,149,0,0.35)] backdrop-blur-md transition-colors hover:bg-accent hover:text-[#111] lg:right-8 lg:bottom-8 lg:size-12"
        >
          <FiArrowUp />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
