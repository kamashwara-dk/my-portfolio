import { motion, AnimatePresence } from "framer-motion";

const EASE_CINEMATIC = [0.76, 0, 0.24, 1] as const;
const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

interface PageTransitionProps {
  active: boolean;
}

const PageTransition = ({ active }: PageTransitionProps) => (
  <AnimatePresence>
    {active && (
      <div className="fixed inset-0 z-[70] pointer-events-none overflow-hidden">
        {/* Top progress bar */}
        <motion.div
          className="absolute top-0 left-0 h-[2px] origin-left z-[75]"
          style={{
            background: "linear-gradient(90deg, #915EFF 0%, #00cea8 50%, #915EFF 100%)",
            boxShadow: "0 0 12px rgba(145,94,255,0.6), 0 0 24px rgba(0,206,168,0.35)",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.88, ease: EASE_SMOOTH }}
        />

        {/* Vertical scan sweep */}
        <motion.div
          className="absolute inset-x-0 z-[74] h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(145,94,255,0.5) 20%, rgba(0,206,168,0.8) 50%, rgba(145,94,255,0.5) 80%, transparent 100%)",
            boxShadow: "0 0 20px rgba(0,206,168,0.4)",
          }}
          initial={{ top: "0%", opacity: 0 }}
          animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.75, ease: EASE_CINEMATIC, delay: 0.05 }}
        />

        {/* Top curtain */}
        <motion.div
          className="absolute inset-x-0 top-0 z-[72]"
          style={{
            height: "calc(50% + 2px)",
            background: "linear-gradient(180deg, #050816 0%, #0d0a2e 85%, #120e35 100%)",
            borderBottom: "1px solid rgba(145,94,255,0.12)",
          }}
          initial={{ y: 0 }}
          animate={{ y: "-100%" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.82, ease: EASE_CINEMATIC, delay: 0.06 }}
        />

        {/* Bottom curtain */}
        <motion.div
          className="absolute inset-x-0 bottom-0 z-[72]"
          style={{
            height: "calc(50% + 2px)",
            background: "linear-gradient(0deg, #050816 0%, #0d0a2e 85%, #120e35 100%)",
            borderTop: "1px solid rgba(0,206,168,0.1)",
          }}
          initial={{ y: 0 }}
          animate={{ y: "100%" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.82, ease: EASE_CINEMATIC, delay: 0.06 }}
        />

        {/* Center seam burst */}
        <motion.div
          className="absolute inset-x-0 z-[73]"
          style={{
            top: "50%",
            height: 3,
            transform: "translateY(-50%)",
            background: "linear-gradient(90deg, transparent, #915EFF, #00cea8, #915EFF, transparent)",
            boxShadow: "0 0 30px rgba(145,94,255,0.5), 0 0 60px rgba(0,206,168,0.25)",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: [0, 1.15, 1.3], opacity: [0, 1, 0] }}
          transition={{ duration: 0.65, ease: EASE_SMOOTH, delay: 0.1 }}
        />

        {/* Soft center glow */}
        <motion.div
          className="absolute inset-0 z-[71] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.55, 0] }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
        >
          <div
            className="w-[min(90vw,520px)] h-[min(90vw,520px)] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(145,94,255,0.2) 0%, rgba(0,206,168,0.08) 40%, transparent 70%)",
            }}
          />
        </motion.div>

        {/* Corner accents */}
        {[
          "top-8 left-8 border-t-2 border-l-2",
          "top-8 right-8 border-t-2 border-r-2",
          "bottom-8 left-8 border-b-2 border-l-2",
          "bottom-8 right-8 border-b-2 border-r-2",
        ].map((position) => (
          <motion.div
            key={position}
            className={`absolute z-[74] w-8 h-8 sm:w-10 sm:h-10 ${position}`}
            style={{ borderColor: "rgba(145,94,255,0.45)" }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.6, 1, 1.1] }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH, delay: 0.12 }}
          />
        ))}

        {/* Brief label */}
        <motion.p
          className="absolute inset-x-0 z-[74] text-center text-[10px] sm:text-xs tracking-[0.35em] uppercase font-semibold"
          style={{
            top: "calc(50% + 18px)",
            color: "rgba(170,166,195,0.7)",
          }}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: [0, 1, 0], y: [6, 0, -4] }}
          transition={{ duration: 0.7, ease: EASE_SMOOTH, delay: 0.18 }}
        >
          Loading Portfolio
        </motion.p>
      </div>
    )}
  </AnimatePresence>
);

export default PageTransition;
