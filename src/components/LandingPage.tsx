import { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import profilePic from "../assets/photo.jpeg";
import reactjsIcon from "../assets/tech/reactjs.png";
import typescriptIcon from "../assets/tech/typescript.png";
import nodejsIcon from "../assets/tech/nodejs.png";
import dockerIcon from "../assets/tech/docker.png";
import gitIcon from "../assets/tech/git.png";
import mongodbIcon from "../assets/tech/mongodb.png";

// ─── Typewriter Hook ──────────────────────────────────────────────────────────
function useTypewriter(words: string[], speed = 75, pause = 2000) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && charIdx < current.length) {
      t = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      t = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }
    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

// ─── Particle Canvas (mouse-reactive) ────────────────────────────────────────
const ParticleCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const COLORS = ["#915EFF", "#00cea8", "#bf61ff", "#56ccf2", "#ffffff"];

    type Particle = {
      x: number; y: number; ox: number; oy: number;
      vx: number; vy: number; size: number; alpha: number; color: string;
    };
    const particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMouseMove);

    for (let i = 0; i < 130; i++) {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      particles.push({
        x, y, ox: x, oy: y,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 2.2 + 0.4,
        alpha: Math.random() * 0.55 + 0.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(145,94,255,${0.13 * (1 - d / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        // mouse repulsion
        const mdx = p.x - mouse.current.x;
        const mdy = p.y - mouse.current.y;
        const md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < 100) {
          const force = (100 - md) / 100;
          p.vx += (mdx / md) * force * 0.8;
          p.vy += (mdy / md) * force * 0.8;
        }

        // drift back toward origin
        p.vx += (p.ox - p.x) * 0.002;
        p.vy += (p.oy - p.y) * 0.002;

        p.vx *= 0.97;
        p.vy *= 0.97;
        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

// ─── Letter-by-letter name reveal ────────────────────────────────────────────
const AnimatedName = () => {
  // "Kamashwara D K" — split into individual chars, keep spaces
  const chars = "Kamashwara D K".split("");

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.045, delayChildren: 0.6 } },
  };
  const letter = {
    hidden: { opacity: 0, y: 30, rotateX: -80 },
    show: {
      opacity: 1, y: 0, rotateX: 0,
      transition: { type: "spring" as const, stiffness: 130, damping: 14 },
    },
  };

  return (
    <motion.h1
      variants={container}
      initial="hidden"
      animate="show"
      className="font-black tracking-tight leading-tight select-none text-center md:text-left max-w-full"
      style={{ perspective: 600, fontSize: "clamp(1.35rem, 5vw, 3rem)" }}
    >
      {chars.map((ch, i) => (
        <motion.span
          key={i}
          variants={letter}
          className="inline-block"
          style={
            // "wara" = indices 6-9 get gradient
            i >= 6 && i <= 9
              ? {
                  background: "linear-gradient(135deg,#915EFF 0%,#00cea8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }
              : ch === " "
              ? { display: "inline-block", width: "0.3em" }
              : { color: "#ffffff" }
          }
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </motion.h1>
  );
};

// ─── 3D-tilt profile photo ────────────────────────────────────────────────────
const TiltPhoto = () => {
  const ref = useRef<HTMLDivElement>(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { stiffness: 120, damping: 18 });
  const sRotY = useSpring(rotY, { stiffness: 120, damping: 18 });
  const glowX = useTransform(sRotY, [-20, 20], ["0%", "100%"]);
  const glowY = useTransform(sRotX, [-20, 20], ["0%", "100%"]);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rotX.set(((e.clientY - cy) / (rect.height / 2)) * -18);
    rotY.set(((e.clientX - cx) / (rect.width / 2)) * 18);
  }, [rotX, rotY]);

  const onLeave = useCallback(() => {
    rotX.set(0);
    rotY.set(0);
  }, [rotX, rotY]);

  return (
    <div className="relative">
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: sRotX, rotateY: sRotY, transformStyle: "preserve-3d", perspective: 800 }}
      className="relative cursor-pointer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.3 }}
    >
      {/* Dynamic glow that follows tilt */}
      <motion.div
        className="absolute -inset-4 rounded-full blur-2xl opacity-60 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(145,94,255,0.7), rgba(0,206,168,0.3), transparent 70%)`,
        }}
      />

      {/* Rotating outer ring */}
      <motion.div
        className="absolute -inset-3 rounded-full border-2 border-dashed border-[#915EFF]/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -inset-6 rounded-full border border-dashed border-[#00cea8]/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />

      {/* Pulsing ring */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full border border-[#915EFF]/30"
          animate={{ scale: [1, 1.6 + i * 0.3], opacity: [0.5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
        />
      ))}

      {/* Photo */}
      <motion.img
        src={profilePic}
        alt="Kamashwara D K"
        className="w-28 h-28 xs:w-32 xs:h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-[#915EFF] relative z-10 block"
        style={{
          boxShadow: "0 0 0 4px rgba(145,94,255,0.25), 0 0 50px rgba(145,94,255,0.45)",
          transform: "translateZ(20px)",
        }}
        whileHover={{ scale: 1.04 }}
        transition={{ type: "spring", stiffness: 300 }}
      />
    </motion.div>

      {/* Status badge — outside 3D tilt so it always stays above the photo */}
      <motion.div
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full z-30 whitespace-nowrap pointer-events-none"
        style={{
          background: "rgba(13,10,46,0.9)",
          border: "1px solid rgba(0,206,168,0.45)",
          backdropFilter: "blur(8px)",
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
      >
        <motion.span
          className="w-2 h-2 rounded-full bg-[#00cea8]"
          animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span className="text-[10px] text-[#00cea8] font-semibold tracking-wide">Available for Work</span>
      </motion.div>
    </div>
  );
};

// ─── Floating tech icons around the photo ────────────────────────────────────
const techIcons = [
  { src: reactjsIcon,    label: "React",      angle: 0   },
  { src: typescriptIcon, label: "TypeScript", angle: 60  },
  { src: nodejsIcon,     label: "Node.js",    angle: 120 },
  { src: dockerIcon,     label: "Docker",     angle: 180 },
  { src: gitIcon,        label: "Git",        angle: 240 },
  { src: mongodbIcon,    label: "MongoDB",    angle: 300 },
];

const FloatingTechIcons = ({ radius }: { radius: number }) => {

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {techIcons.map(({ src, label, angle }, i) => {
        const rad = ((angle - 90) * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;

        return (
          <motion.div
            key={label}
            className="absolute flex flex-col items-center gap-1"
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0, x: x * 0.3, y: y * 0.3 }}
            animate={{ opacity: 1, scale: 1, x, y }}
            transition={{ type: "spring", stiffness: 90, damping: 14, delay: 1.4 + i * 0.1 }}
          >
            <motion.div
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center"
              style={{
                background: "rgba(21,16,48,0.85)",
                border: "1px solid rgba(145,94,255,0.35)",
                backdropFilter: "blur(8px)",
                boxShadow: "0 0 14px rgba(145,94,255,0.25)",
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
              whileHover={{ scale: 1.2, boxShadow: "0 0 24px rgba(145,94,255,0.6)" }}
            >
              <img src={src} alt={label} className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
            </motion.div>
            <span className="text-[10px] sm:text-[11px] text-[#aaa6c3]/70 font-medium tracking-wide hidden xs:block">{label}</span>
          </motion.div>
        );
      })}
    </div>
  );
};

// ─── Cursor glow ──────────────────────────────────────────────────────────────
const CursorGlow = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });

  useEffect(() => {
    const fn = (e: MouseEvent) => { mx.set(e.clientX - 220); my.set(e.clientY - 220); };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, [mx, my]);

  return (
    <motion.div
      className="fixed pointer-events-none z-0 w-[min(90vw,440px)] h-[min(90vw,440px)] rounded-full hidden sm:block"
      style={{
        x: sx, y: sy,
        background: "radial-gradient(circle, rgba(145,94,255,0.07) 0%, transparent 65%)",
      }}
    />
  );
};

export const TRANSITION_COMPLETE_MS = 920;

// ─── Stats counter ────────────────────────────────────────────────────────────
const stats = [
  { value: "9.33", label: "CGPA", suffix: "" },
  { value: "5",    label: "Projects", suffix: "+" },
  { value: "7",    label: "Certs", suffix: "+" },
  { value: "3",    label: "Internships", suffix: "+" },
];

const StatCard = ({ value, label, suffix, delay }: typeof stats[0] & { delay: number }) => (
  <motion.div
    className="text-center px-2 sm:px-4 py-2 rounded-xl w-full"
    style={{
      background: "rgba(21,16,48,0.6)",
      border: "1px solid rgba(145,94,255,0.2)",
      backdropFilter: "blur(8px)",
    }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ borderColor: "rgba(145,94,255,0.6)", boxShadow: "0 0 20px rgba(145,94,255,0.2)" }}
  >
    <div
      className="text-xl sm:text-2xl font-black"
      style={{
        background: "linear-gradient(135deg,#915EFF,#00cea8)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {value}{suffix}
    </div>
    <div className="text-[10px] sm:text-[11px] text-[#aaa6c3] uppercase tracking-wider sm:tracking-widest mt-0.5">{label}</div>
  </motion.div>
);

// ─── Scroll-to-explore indicator ─────────────────────────────────────────────
const ScrollExplore = ({ onExplore }: { onExplore: () => void }) => (
  <motion.button
    type="button"
    onClick={onExplore}
    className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-2 group"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 2.4, duration: 0.6 }}
    aria-label="Scroll to explore portfolio"
  >
    <span className="text-[10px] text-[#aaa6c3]/55 tracking-[0.2em] uppercase group-hover:text-[#00cea8] transition-colors duration-300">
      Scroll to explore
    </span>
    <motion.div
      className="w-6 h-10 rounded-full border-2 border-[#915EFF]/45 flex justify-center pt-2 group-hover:border-[#00cea8]/60 transition-colors duration-300"
      animate={{ y: [0, 4, 0] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        className="w-1 h-2 rounded-full bg-[#00cea8]"
        animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4 text-[#915EFF]/60 group-hover:text-[#00cea8] transition-colors duration-300"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      animate={{ y: [0, 5, 0] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </motion.svg>
  </motion.button>
);

// ─── Main Landing Page ────────────────────────────────────────────────────────
interface LandingPageProps {
  onReveal: () => void;
  onComplete: () => void;
}

const LandingPage = ({ onReveal, onComplete }: LandingPageProps) => {
  const roles = [
    "Cloud Computing Engineer",
    "AI / ML Developer",
    "Full Stack Developer",
    "React Native Developer",
    "Backend Engineer",
  ];
  const role = useTypewriter(roles, 72, 2000);
  const [orbitRadius, setOrbitRadius] = useState(128);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);
  const [ripple, setRipple] = useState(false);
  const exploreTriggered = useRef(false);

  const handleExplore = useCallback((viaScroll = false) => {
    if (exiting || exploreTriggered.current) return;
    exploreTriggered.current = true;
    if (!viaScroll) setRipple(true);
    setExiting(true);

    document.body.classList.remove("landing-active");
    onReveal();

    if (!viaScroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    setTimeout(() => {
      setGone(true);
      onComplete();
    }, TRANSITION_COMPLETE_MS);
  }, [exiting, onReveal, onComplete]);

  useEffect(() => {
    document.body.classList.add("landing-active");
    return () => document.body.classList.remove("landing-active");
  }, []);

  useEffect(() => {
    const updateOrbit = () => {
      const width = window.innerWidth;
      if (width < 380) setOrbitRadius(78);
      else if (width < 640) setOrbitRadius(92);
      else setOrbitRadius(128);
    };

    updateOrbit();
    window.addEventListener("resize", updateOrbit);
    return () => window.removeEventListener("resize", updateOrbit);
  }, []);

  useEffect(() => {
    if (exiting) return;

    let wheelAccumulator = 0;
    let wheelResetTimer: ReturnType<typeof setTimeout>;

    const onWheel = (e: WheelEvent) => {
      wheelAccumulator += e.deltaY;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => {
        wheelAccumulator = 0;
      }, 200);
      if (wheelAccumulator > 90) handleExplore(true);
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const delta = touchStartY - e.changedTouches[0].clientY;
      if (delta > 60) handleExplore(true);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      clearTimeout(wheelResetTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [exiting, handleExplore]);

  if (gone) return null;

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto py-6 sm:py-0"
        style={{
          background: "linear-gradient(135deg,#050816 0%,#0d0a2e 50%,#050816 100%)",
          pointerEvents: exiting ? "none" : "auto",
        }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Backgrounds */}
        <ParticleCanvas />
        <div className="landing-grid" />
        <div className="landing-noise" />
        <CursorGlow />

        {/* Ambient blobs */}
        <div className="absolute top-1/4 left-1/4 w-[min(100vw,500px)] h-[min(100vw,500px)] rounded-full opacity-[0.07] blur-[100px] pointer-events-none"
          style={{ background: "radial-gradient(circle,#915EFF,transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-[min(80vw,400px)] h-[min(80vw,400px)] rounded-full opacity-[0.07] blur-[100px] pointer-events-none"
          style={{ background: "radial-gradient(circle,#00cea8,transparent)" }} />

        {/* ── Corner labels ── */}
        <motion.div className="absolute top-5 left-5 z-10 hidden sm:block"
          initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.0 }}>
          <p className="text-[#aaa6c3]/35 text-[9px] tracking-widest uppercase">Welcome to</p>
          <p className="text-xs font-bold" style={{
            background: "linear-gradient(90deg,#915EFF,#00cea8)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Kamashwara's Space</p>
        </motion.div>

        <motion.div className="absolute top-5 right-5 text-right z-10 hidden sm:block"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0 }}>
          <p className="text-[#aaa6c3]/35 text-[9px] tracking-widest uppercase">Portfolio</p>
          <p className="text-[#915EFF]/50 text-[9px] font-mono">v1.1.4</p>
        </motion.div>

        {/* ── Main card — two-column on md+, single column on mobile ── */}
        <motion.div
          className="relative z-10 w-full mx-2 sm:mx-4 flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-10 px-4 sm:px-6 py-6 sm:py-8 md:px-10 md:py-10 rounded-2xl sm:rounded-3xl my-auto"
          style={{
            background: exiting ? "rgba(5,8,22,0.85)" : "rgba(5,8,22,0.5)",
            border: "1px solid rgba(145,94,255,0.18)",
            backdropFilter: exiting ? "none" : "blur(22px)",
            WebkitBackdropFilter: exiting ? "none" : "blur(22px)",
            boxShadow: "0 0 80px rgba(145,94,255,0.08), inset 0 0 40px rgba(145,94,255,0.03)",
            maxWidth: "min(92vw, 860px)",
          }}
          initial={{ opacity: 0, scale: 0.93, y: 28 }}
          animate={
            exiting
              ? { opacity: 0, scale: 0.94, y: 28 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* ── LEFT: Photo + floating icons ── */}
          <div
            className="relative flex-shrink-0 flex items-center justify-center w-[200px] h-[200px] xs:w-[220px] xs:h-[220px] sm:w-[250px] sm:h-[250px] md:w-[280px] md:h-[280px]"
          >
            <FloatingTechIcons radius={orbitRadius} />
            <TiltPhoto />
          </div>

          {/* ── RIGHT: Text content ── */}
          <div className="flex flex-col items-center md:items-start gap-4 flex-1 min-w-0">

            {/* Name — single line guaranteed via clamp */}
            <AnimatedName />

            {/* Typewriter */}
            <motion.div className="min-h-6 flex items-center justify-center md:justify-start w-full"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
              <span className="text-xs sm:text-sm md:text-base text-[#aaa6c3] font-medium text-center md:text-left leading-snug">
                {role}
                <motion.span
                  className="inline-block w-[2px] h-[1em] bg-[#915EFF] ml-1 align-middle rounded-sm"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                />
              </span>
            </motion.div>

            {/* Stats row */}
            <motion.div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
              {stats.map((s, i) => (
                <StatCard key={s.label} {...s} delay={1.9 + i * 0.1} />
              ))}
            </motion.div>

            {/* CTA button */}
            <motion.button
              onClick={() => handleExplore(false)}
              className="relative w-full sm:w-auto px-6 sm:px-8 py-3 min-h-[44px] rounded-full font-bold text-white text-sm sm:text-base overflow-hidden"
              style={{
                background: "linear-gradient(135deg,#915EFF 0%,#6d28d9 50%,#00cea8 100%)",
                backgroundSize: "200% 200%",
                boxShadow: "0 0 28px rgba(145,94,255,0.5), 0 0 56px rgba(145,94,255,0.15)",
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.1, type: "spring", stiffness: 180 }}
              whileHover={{ scale: 1.06, boxShadow: "0 0 50px rgba(145,94,255,0.75)" }}
              whileTap={{ scale: 0.96 }}
            >
              <AnimatePresence>
                {ripple && (
                  <motion.span className="absolute inset-0 rounded-full bg-white/25"
                    initial={{ scale: 0, opacity: 1 }} animate={{ scale: 3.5, opacity: 0 }}
                    exit={{}} transition={{ duration: 0.55 }} />
                )}
              </AnimatePresence>
              <span className="absolute inset-0 overflow-hidden rounded-full">
                <motion.span
                  className="absolute top-0 bottom-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  animate={{ x: ["-100%", "400%"] }}
                  transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.2 }}
                />
              </span>
              <span className="relative flex items-center gap-2">
                Explore Portfolio
                <motion.svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                  animate={{ x: [0, 5, 0] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </motion.svg>
              </span>
            </motion.button>

            {/* Social links — inside card, never overlaps */}
            <motion.div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 mt-1 w-full"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3 }}>
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/in/kamashwara-dk", hoverColor: "#915EFF" },
                { label: "GitHub",   href: "https://github.com/kamashwara-dk",          hoverColor: "#915EFF" },
                { label: "Resume",   href: "/resume.pdf", download: "Kamashwara_Resume.pdf", hoverColor: "#00cea8" },
              ].map((link, i) => (
                <span key={link.label} className="flex items-center gap-4">
                  {i > 0 && <span className="text-[#aaa6c3]/25 text-xs hidden sm:inline">·</span>}
                  <motion.a
                    href={link.href}
                    target={link.download ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    download={link.download}
                    className="text-[#aaa6c3] text-xs font-medium tracking-wide transition-colors duration-300"
                    whileHover={{ color: link.hoverColor }}
                  >
                    {link.label}
                  </motion.a>
                </span>
              ))}
            </motion.div>

          </div>{/* end right col */}
        </motion.div>

        <ScrollExplore onExplore={() => handleExplore(true)} />
      </motion.div>
    </>
  );
};

export default LandingPage;
