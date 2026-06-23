import { useRef, useEffect } from "react";
import { Link } from "wouter";
import { ChevronRight, Home as HomeIcon } from "lucide-react";
import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  breadcrumb: { label: string; href?: string }[];
}

/* ── Deterministic pseudo-random seeded by index ── */
function seeded(i: number, offset = 0) {
  return ((Math.sin(i * 127.1 + offset * 311.7) * 43758.5453) % 1 + 1) / 2;
}

/* ── Orb config ── */
const ORBS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  x: seeded(i, 0) * 100,
  y: seeded(i, 1) * 100,
  size: 6 + seeded(i, 2) * 340,
  dur: 14 + seeded(i, 3) * 26,
  delay: seeded(i, 4) * -30,
  dx: (seeded(i, 5) - 0.5) * 120,
  dy: (seeded(i, 6) - 0.5) * 80,
  opacity: 0.04 + seeded(i, 7) * 0.18,
  blur: 20 + seeded(i, 8) * 80,
  color: i % 3 === 0 ? "#f7931e" : i % 3 === 1 ? "#1e3a8a" : "#3b5fd4",
}));

/* ── Star/dust particles ── */
const STARS = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  x: seeded(i, 10) * 100,
  y: seeded(i, 11) * 100,
  size: 1 + seeded(i, 12) * 2.5,
  dur: 5 + seeded(i, 13) * 18,
  delay: seeded(i, 14) * -20,
  dy: 8 + seeded(i, 15) * 22,
  opacity: 0.15 + seeded(i, 16) * 0.55,
}));

/* ── Wave paths ── */
const WAVES = [
  { d: "M-100,60 C150,20 350,100 600,50 S900,10 1200,55 S1540,80 1700,45", delay: 0,   dur: 18, opacity: 0.06 },
  { d: "M-100,40 C200,80 400,10 650,60 S950,100 1250,40 S1540,20 1700,65", delay: 6,   dur: 24, opacity: 0.04 },
  { d: "M-100,80 C100,30 300,90 550,35 S850,80 1150,30 S1440,70 1700,25", delay: 12,  dur: 20, opacity: 0.05 },
];

export default function PageHero({ title, breadcrumb }: PageHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);

  /* ── Mouse parallax ── */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - r.left) / r.width,
        y: (e.clientY - r.top) / r.height,
      };
    };

    let tick = false;
    const animate = () => {
      if (!tick) return;
      const { x, y } = mouseRef.current;
      const ox = (x - 0.5) * 28;
      const oy = (y - 0.5) * 18;
      if (layer1Ref.current)
        layer1Ref.current.style.transform = `translate3d(${ox * 0.35}px,${oy * 0.35}px,0)`;
      if (layer2Ref.current)
        layer2Ref.current.style.transform = `translate3d(${ox * 0.7}px,${oy * 0.7}px,0)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseenter", () => { tick = true; animate(); });
    el.addEventListener("mouseleave", () => {
      tick = false;
      cancelAnimationFrame(rafRef.current);
      if (layer1Ref.current) layer1Ref.current.style.transform = "";
      if (layer2Ref.current) layer2Ref.current.style.transform = "";
    });

    return () => {
      el.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: "linear-gradient(135deg,#040d24 0%,#0a1842 35%,#0f2060 60%,#0a1842 80%,#060e26 100%)" }}
    >
      {/* ── CSS keyframes injected once ── */}
      <style>{`
        @keyframes phFloat{0%,100%{transform:translate3d(0,0,0)}33%{transform:translate3d(var(--dx),var(--dy),0)}66%{transform:translate3d(calc(var(--dx)*-0.6),calc(var(--dy)*0.4),0)}}
        @keyframes phPulse{0%,100%{opacity:var(--op-lo)}50%{opacity:var(--op-hi)}}
        @keyframes phRise{0%{transform:translate3d(0,0,0);opacity:0}15%{opacity:var(--op)}85%{opacity:var(--op)}100%{transform:translate3d(0,calc(var(--dy)*-1px),0);opacity:0}}
        @keyframes phWave{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes phSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes phBreath{0%,100%{transform:scale(1);opacity:0.06}50%{transform:scale(1.18);opacity:0.13}}
      `}</style>

      {/* ── Layer 1: deep blurred orbs — slowest parallax ── */}
      <div ref={layer1Ref} className="absolute inset-0 z-0 pointer-events-none will-change-transform" style={{ transition: "transform 0.12s linear" }}>
        {ORBS.slice(0, 8).map((o) => (
          <div
            key={o.id}
            className="absolute rounded-full"
            style={{
              left: `${o.x}%`,
              top: `${o.y}%`,
              width: o.size,
              height: o.size,
              background: o.color,
              filter: `blur(${o.blur}px)`,
              opacity: o.opacity,
              "--dx": `${o.dx}px`,
              "--dy": `${o.dy}px`,
              "--op-lo": o.opacity * 0.5,
              "--op-hi": o.opacity,
              animation: `phFloat ${o.dur}s ${o.delay}s ease-in-out infinite, phPulse ${o.dur * 0.6}s ${o.delay}s ease-in-out infinite`,
              willChange: "transform, opacity",
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* ── Layer 2: medium orbs — medium parallax ── */}
      <div ref={layer2Ref} className="absolute inset-0 z-0 pointer-events-none will-change-transform" style={{ transition: "transform 0.08s linear" }}>
        {ORBS.slice(8).map((o) => (
          <div
            key={o.id}
            className="absolute rounded-full"
            style={{
              left: `${o.x}%`,
              top: `${o.y}%`,
              width: o.size * 0.45,
              height: o.size * 0.45,
              background: o.color,
              filter: `blur(${o.blur * 0.4}px)`,
              opacity: o.opacity * 1.4,
              "--dx": `${o.dx * 1.4}px`,
              "--dy": `${o.dy * 1.4}px`,
              "--op-lo": o.opacity * 0.4,
              "--op-hi": o.opacity * 1.6,
              animation: `phFloat ${o.dur * 0.7}s ${o.delay}s ease-in-out infinite, phPulse ${o.dur * 0.45}s ${o.delay * 0.8}s ease-in-out infinite`,
              willChange: "transform, opacity",
            } as React.CSSProperties}
          />
        ))}

        {/* ── Rotating ring accent ── */}
        <div
          className="absolute rounded-full border border-primary/15"
          style={{ width: 320, height: 320, top: "15%", right: "8%", animation: "phSpin 40s linear infinite", willChange: "transform" }}
        />
        <div
          className="absolute rounded-full border border-white/5"
          style={{ width: 180, height: 180, bottom: "20%", left: "12%", animation: "phSpin 28s linear infinite reverse", willChange: "transform" }}
        />

        {/* ── Central glow breathing ── */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width: 500, height: 200, background: "radial-gradient(ellipse,rgba(247,147,30,0.09) 0%,transparent 70%)", animation: "phBreath 8s ease-in-out infinite", willChange: "transform, opacity" }}
        />
      </div>

      {/* ── Animated SVG wave lines ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-100">
        <svg className="absolute w-[200%] h-full" viewBox="0 0 1700 160" preserveAspectRatio="none">
          {WAVES.map((w, i) => (
            <path
              key={i}
              d={w.d + " " + w.d}
              fill="none"
              stroke="rgba(247,147,30,0.5)"
              strokeWidth="0.8"
              opacity={w.opacity}
              style={{
                animation: `phWave ${w.dur}s ${w.delay}s linear infinite`,
                willChange: "transform",
              }}
            />
          ))}
        </svg>
      </div>

      {/* ── Star / dust particles — fastest parallax ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {STARS.map((s) => (
          <div
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              "--op": s.opacity,
              "--dy": s.dy,
              animation: `phRise ${s.dur}s ${s.delay}s ease-in-out infinite`,
              willChange: "transform, opacity",
            } as React.CSSProperties}
          />
        ))}
        {/* Orange accent sparks */}
        {STARS.filter((_, i) => i % 5 === 0).map((s) => (
          <div
            key={`o-${s.id}`}
            className="absolute rounded-full"
            style={{
              left: `${(s.x + 13) % 100}%`,
              top: `${(s.y + 7) % 100}%`,
              width: s.size * 0.8,
              height: s.size * 0.8,
              background: "rgba(247,147,30,0.7)",
              "--op": s.opacity * 0.6,
              "--dy": s.dy * 1.3,
              animation: `phRise ${s.dur * 1.2}s ${s.delay * 0.7}s ease-in-out infinite`,
              willChange: "transform, opacity",
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* ── Grid vignette overlay (subtle) ── */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Edge vignette ── */}
      <div className="absolute inset-0 z-0" style={{ background: "radial-gradient(ellipse 100% 100% at 50% 50%,transparent 40%,rgba(4,13,36,0.6) 100%)" }} />

      {/* ── Glassmorphism glow behind title ── */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] pointer-events-none"
        style={{ width: "min(600px,90vw)", height: 160, background: "radial-gradient(ellipse,rgba(59,95,212,0.13) 0%,rgba(247,147,30,0.05) 50%,transparent 75%)", filter: "blur(24px)" }}
      />

      {/* ── Bottom curved divider ── */}
      <svg className="absolute bottom-0 left-0 w-full h-12 md:h-16 z-[2] text-background" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,80 C240,20 480,0 720,20 C960,40 1200,60 1440,30 L1440,80 Z" fill="currentColor" />
      </svg>

      {/* ── Content ── */}
      <div className="container px-4 md:px-8 mx-auto relative z-10 flex flex-col items-center text-center">
        {/* Top ornament */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center gap-3 mb-5"
          aria-hidden="true"
        >
          <motion.span initial={{ width: 0 }} animate={{ width: "3rem" }} transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }} className="block h-px bg-primary/70" />
          <motion.span initial={{ scale: 0, rotate: 0 }} animate={{ scale: 1, rotate: 45 }} transition={{ duration: 0.5, delay: 0.4, type: "spring", stiffness: 220 }} className="block w-2 h-2 bg-primary" />
          <motion.span initial={{ width: 0 }} animate={{ width: "3rem" }} transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }} className="block h-px bg-primary/70" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl font-serif font-bold text-white mb-5 tracking-tight drop-shadow-lg"
        >
          {title}
        </motion.h1>

        {/* Underline accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
          className="flex items-center gap-2 mb-6"
          aria-hidden="true"
        >
          <span className="block w-12 h-[3px] rounded-full bg-primary" />
          <span className="block w-2 h-2 rounded-full bg-primary" />
          <span className="block w-12 h-[3px] rounded-full bg-primary" />
        </motion.div>

        <motion.nav
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-sm md:text-base font-medium shadow-lg"
        >
          <Link href="/" className="inline-flex items-center gap-1.5 text-white/85 hover:text-primary transition-colors">
            <HomeIcon className="w-4 h-4" />
            Home
          </Link>
          {breadcrumb.map((crumb, index) => (
            <div key={index} className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-white/50" />
              {crumb.href ? (
                <Link href={crumb.href} className="text-white/85 hover:text-primary transition-colors">{crumb.label}</Link>
              ) : (
                <span className="text-primary font-semibold">{crumb.label}</span>
              )}
            </div>
          ))}
        </motion.nav>
      </div>
    </div>
  );
}
