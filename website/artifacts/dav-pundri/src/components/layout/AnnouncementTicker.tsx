import { useRef, useEffect, useState } from "react";
import { Megaphone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ANNOUNCEMENTS = [
  "🎉 Admissions Open 2026-27 — Apply Now for Classes Nursery to XII",
  "📅 Annual Sports Day: 25 June 2026 — All parents are cordially invited",
  "📝 Half-Yearly Exam Schedule released — Check Notices section",
  "🏆 Our students secured Top Ranks in CBSE Board 2025-26 — Congratulations!",
  "🌿 Summer Vacation: 20 June – 10 July 2026",
  "📢 Parent-Teacher Meeting: 18 June 2026 (9 AM – 1 PM)",
  "🎨 Inter-School Art Competition winners announced — View Gallery",
];

export default function AnnouncementTicker() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let x = 0;
    let raf: number;
    const speed = 0.6;

    function animate() {
      x -= speed;
      const half = track!.scrollWidth / 2;
      if (Math.abs(x) >= half) x = 0;
      track!.style.transform = `translateX(${x}px)`;
      raf = requestAnimationFrame(animate);
    }

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  const doubled = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="bg-primary text-white text-sm font-medium overflow-hidden relative z-40 select-none"
        >
          <div className="flex items-center">
            {/* Label badge */}
            <div className="shrink-0 flex items-center gap-1.5 bg-white/20 px-3 h-9 border-r border-white/20 z-10">
              <Megaphone className="w-3.5 h-3.5 shrink-0" />
              <span className="font-bold text-xs uppercase tracking-wide whitespace-nowrap">Notice</span>
            </div>

            {/* Scrolling text */}
            <div className="flex-1 overflow-hidden h-9 relative">
              <div ref={trackRef} className="flex items-center h-full gap-0 will-change-transform whitespace-nowrap">
                {doubled.map((text, i) => (
                  <span key={i} className="inline-flex items-center h-full px-8 text-white/95">
                    {text}
                    <span className="ml-8 text-white/40">◆</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Close button */}
            <button
              onClick={() => setVisible(false)}
              className="shrink-0 flex items-center justify-center w-9 h-9 border-l border-white/20 hover:bg-white/20 transition-colors"
              aria-label="Close announcements"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
