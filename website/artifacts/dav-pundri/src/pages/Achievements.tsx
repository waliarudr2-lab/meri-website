import { useEffect, useState } from "react";
import PageHero from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { Trophy, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedBg from "@/components/ui/AnimatedBg";

const sportsSlides = [
  "/images/sports1.jpg",
  "/images/sports2.jpg",
  "/images/sports3.jpg",
  "/images/sports4.jpg",
  "/images/sports5.jpg",
  "/images/sports6.jpg",
];

const academicAchievers = [
  { name: "Kanan Nandrajog", score: "98.59 Percentile", exam: "JEE Mains 2026", bgPos: "20% 55%", bgSize: "600%" },
  { name: "Anshika", score: "97.31 Percentile", exam: "JEE Mains 2026", bgPos: "76% 53%", bgSize: "600%" },
  { name: "Tanisha", score: "91.98 Percentile", exam: "JEE Mains 2026", bgPos: "50% 85%", bgSize: "600%" },
];

const reelCodes = ["DH49R6BTn2h", "DHpz-t7zHzq", "DHXxVClT0lJ", "DHnFlgnTV2H"];

export default function Achievements() {
  const [slide, setSlide] = useState(0);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % sportsSlides.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero
        title="Student Achievements"
        breadcrumb={[{ label: "About Us" }, { label: "Achievements" }]}
      />

      <section className="py-16 md:py-24 bg-background relative overflow-hidden">
        <AnimatedBg density="rich" />
        <div className="container mx-auto px-4 md:px-8 space-y-24 relative z-10">

          {/* JEE Mains Toppers */}
          <div>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
                <span className="w-8 h-0.5 bg-primary"></span>
                Academics
                <span className="w-8 h-0.5 bg-primary"></span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary">JEE MAINS TOPPERS 2026</h2>
              <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
                Our students have consistently achieved outstanding ranks in JEE Mains, making DAV Public School Pundri proud on a national stage.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {academicAchievers.map((student, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="text-center overflow-hidden border-border shadow-md bg-white hover:shadow-xl transition-shadow duration-300">
                    <div className="h-2 bg-primary w-full"></div>
                    <div className="pt-6 px-6">
                      <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-accent mb-4 shadow-md">
                        <div
                          className="w-full h-full rounded-full"
                          style={{
                            backgroundImage: "url('/images/jee-toppers-2026.jpg')",
                            backgroundSize: student.bgSize,
                            backgroundPosition: student.bgPos,
                            backgroundRepeat: "no-repeat",
                          }}
                        />
                      </div>
                      <h3 className="font-bold text-lg text-secondary mb-1">{student.name}</h3>
                      <p className="text-xs text-muted-foreground mb-4">{student.exam}</p>
                    </div>
                    <div className="bg-accent py-3">
                      <p className="text-lg font-bold text-primary">{student.score}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sports Achievements */}
          <div>
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
                <span className="w-8 h-0.5 bg-primary"></span>
                Sports
                <span className="w-8 h-0.5 bg-primary"></span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary">Sports Achievements</h2>
              <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
                Our athletes have brought laurels at district, state, and national levels — showcasing the true sporting spirit of DAV Pundri.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              {/* Slideshow */}
              <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl bg-gray-100" style={{ aspectRatio: "4/3" }}>
                <AnimatePresence mode="sync">
                  <motion.img
                    key={slide}
                    src={sportsSlides[slide]}
                    alt={`Sports Achievement ${slide + 1}`}
                    className="absolute inset-0 w-full h-full object-contain"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1 }}
                    transition={{ opacity: { duration: 1.2, ease: "easeInOut" }, scale: { duration: 5, ease: "easeOut" } }}
                  />
                </AnimatePresence>

                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-secondary/60 via-transparent to-transparent rounded-2xl" />

                {/* Slide indicator dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                  {sportsSlides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSlide(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === slide ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>

                {/* Trophy badge */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-primary/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                  <Trophy className="w-4 h-4" />
                  National &amp; State Level Achievements
                </div>
              </div>

              {/* Caption strip */}
              <div className="mt-4 text-center text-sm text-muted-foreground">
                Swipe through to see our champions — from Volleyball &amp; Hockey to Cricket &amp; Karate.
              </div>
            </motion.div>
          </div>

          {/* Students Reviews */}
          <div>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
                <span className="w-8 h-0.5 bg-primary"></span>
                What They Say
                <span className="w-8 h-0.5 bg-primary"></span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary">STUDENTS REVIEWS</h2>
              <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
                Hear directly from our students — their experiences, stories, and memories from DAV Public School Pundri.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {reelCodes.map((code, i) => {
                const isActive = activeVideo === code;
                return (
                  <motion.div
                    key={code}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12, duration: 0.55 }}
                    className="relative group"
                  >
                    {/* Orange glassy shine border — always animated when active */}
                    <div
                      className={`absolute -inset-[3px] rounded-[1.15rem] pointer-events-none transition-opacity duration-300 ${isActive ? "opacity-100 orange-shine-border" : "opacity-0 group-hover:opacity-60"}`}
                      style={
                        !isActive
                          ? {
                              border: "2px solid rgba(251,146,60,0.5)",
                              borderRadius: "1rem",
                              boxShadow: "0 0 10px 2px rgba(251,146,60,0.3)",
                            }
                          : {}
                      }
                    />

                    {/* Glassy mirror background */}
                    <div
                      className="absolute -inset-2 rounded-3xl pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,200,100,0.06) 50%, rgba(255,255,255,0.10) 100%)",
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                    />

                    {/* Video card */}
                    <div className="relative rounded-2xl overflow-hidden shadow-xl bg-gray-950">
                      {isActive ? (
                        /* Iframe — only rendered when active, unmounts when another is clicked */
                        <iframe
                          key={`iframe-${code}`}
                          src={`https://www.instagram.com/reel/${code}/embed/`}
                          className="w-full"
                          style={{ height: "560px", border: "none" }}
                          scrolling="no"
                          allowFullScreen
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                          title={`Student Review ${i + 1}`}
                        />
                      ) : (
                        /* Play button placeholder when not active */
                        <button
                          onClick={() => setActiveVideo(code)}
                          className="w-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 transition-all duration-300 cursor-pointer group/play"
                          style={{ height: "560px", border: "none" }}
                          aria-label={`Play Student Review ${i + 1}`}
                        >
                          {/* Orange glow ring around play button */}
                          <div className="relative mb-5">
                            <div className="absolute inset-0 rounded-full bg-orange-400 opacity-30 blur-xl scale-150 group-hover/play:opacity-50 transition-opacity" />
                            <div className="relative w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center shadow-lg group-hover/play:scale-110 transition-transform duration-300">
                              <Play className="w-7 h-7 text-white fill-white ml-1" />
                            </div>
                          </div>
                          <p className="text-white/70 text-sm font-medium tracking-wide">
                            Student Review {i + 1}
                          </p>
                          <p className="text-orange-400/80 text-xs mt-1">
                            Click to play
                          </p>
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
