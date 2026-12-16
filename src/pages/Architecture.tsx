// Architecture page: for now it says "in progress", later it will show the architecture work
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

export default function Architecture() {
  return (
    <main className="dotted-bg flex min-h-screen flex-col items-center justify-center px-6 text-center">
      {/* small orange label */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-[12px] font-semibold tracking-[0.25em] text-accent"
      >
        ARCHITECTURE
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-3 text-[40px] font-extrabold leading-tight lg:text-[64px]"
      >
        Work in <span className="text-accent">progress</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-4 max-w-[420px] text-[16px] text-muted lg:text-[18px]"
      >
        My architecture projects are being added here. Please check back soon.
      </motion.p>

      {/* back to the main page */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        whileTap={{ scale: 0.96 }}
        className="mt-8"
      >
        <Link
          to="/"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-[#111] shadow-[0_0_24px_rgba(255,149,0,0.35)]"
        >
          <FiArrowLeft /> Back to home
        </Link>
      </motion.div>
    </main>
  );
}