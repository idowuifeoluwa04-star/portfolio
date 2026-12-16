// Curtain loader: ID logo and an orange line, then two panels slide apart to show the page
import { motion } from "framer-motion";

type Props = {
  open: boolean;
};

// how the curtain moves
const slide = { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const };

export default function Loader({ open }: Props) {
  return (
    <div
      className={`fixed inset-0 z-[100] ${open ? "pointer-events-none" : ""}`}
    >
      {/* top half of the curtain */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0c0c0c]"
        animate={{ y: open ? "-101%" : "0%" }}
        transition={slide}
      />

      {/* bottom half of the curtain */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0c0c0c]"
        animate={{ y: open ? "101%" : "0%" }}
        transition={slide}
      />

      {/* thin orange line opening across the middle */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          className="block h-px w-[min(70vw,360px)] bg-accent"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: open ? 0 : 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </div>

      {/* ID logo in the middle */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="flex h-[52px] w-[52px] items-center justify-center rounded-md border-2 border-accent bg-[#0c0c0c] text-[22px] leading-none font-bold text-white shadow-[0_0_20px_rgba(255,149,0,0.5)]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: open ? 0 : 1, scale: 1 }}
          transition={{ duration: 0.5, delay: open ? 0 : 0.2 }}
        >
          ID
        </motion.div>
      </div>
    </div>
  );
}
