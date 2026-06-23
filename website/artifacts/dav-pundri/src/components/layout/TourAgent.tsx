import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import {
  X,
  MapPin,
  ArrowLeft,
  ArrowRight,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ChatBot from "@/components/layout/ChatBot";

const TOUR_STEPS = [
  {
    id: "welcome",
    label: "Welcome",
    path: null,
    audio: "/audio/davi-welcome.mp3",
    icon: "👋",
    description: "Start your journey",
    script: [
      "Welcome to D.A.V. Public School, Pundri!",
      "I am Davi, your virtual school guide.",
      "I am here to take you on a guided tour of our school.",
      "Would you like to start the tour?",
    ],
  },
  {
    id: "home",
    label: "Home",
    path: "/",
    audio: "/audio/tour-home.mp3",
    icon: "🏠",
    description: "About the school",
    script: [
      "You are now on the Home page of D.A.V. Public School, Pundri.",
      "One of the premier educational institutions in Haryana.",
      "From here you can explore all sections of our school website.",
      "Let us continue the tour!",
    ],
  },
  {
    id: "about",
    label: "About Us",
    path: "/about",
    audio: "/audio/tour-about.mp3",
    icon: "🏛️",
    description: "Our history & values",
    script: [
      "D.A.V. Public School, Pundri is affiliated with CBSE.",
      "We serve students across Kaithal district.",
      "We follow the DAV philosophy: Educating for Life —",
      "developing not just intelligent students, but responsible citizens.",
      "Our experienced staff and modern infrastructure make us",
      "one of the most trusted schools in the region.",
    ],
  },
  {
    id: "academics",
    label: "Academics",
    path: "/academics",
    audio: "/audio/tour-academics.mp3",
    icon: "📚",
    description: "Curriculum & classes",
    script: [
      "At D.A.V. Public School, Pundri, we offer a comprehensive",
      "CBSE curriculum from Class 1 through Class 12.",
      "This includes Primary, Middle, Secondary,",
      "and Senior Secondary sections.",
      "Science, Commerce, and Arts streams are available",
      "in Class 11 and 12.",
      "We emphasize conceptual learning and critical thinking.",
    ],
  },
  {
    id: "admission",
    label: "Admission",
    path: "/admission",
    audio: "/audio/tour-admission.mp3",
    icon: "📝",
    description: "How to apply",
    script: [
      "Interested in admissions?",
      "The process involves submitting a registration form",
      "with required documents like birth certificate,",
      "Aadhar card, and previous marksheets,",
      "followed by a basic interaction.",
      "Admissions typically open in April",
      "at the start of each academic session.",
    ],
  },
  {
    id: "faculty",
    label: "Faculty",
    path: "/faculty",
    audio: "/audio/tour-faculty.mp3",
    icon: "👩‍🏫",
    description: "Our educators",
    script: [
      "Our greatest strength at D.A.V. Public School",
      "is our dedicated team of educators.",
      "All teachers hold relevant academic degrees.",
      "Many have undergone specialized CBSE training.",
      "We have subject specialists for every stream,",
      "a trained counselor, and a supportive administrative staff.",
    ],
  },
  {
    id: "infrastructure",
    label: "Facilities",
    path: "/infrastructure",
    audio: "/audio/tour-infrastructure.mp3",
    icon: "🏟️",
    description: "Campus & labs",
    script: [
      "Our school offers excellent facilities —",
      "fully equipped Science labs,",
      "a modern Computer lab,",
      "a rich Library,",
      "a large Sports ground, an Art room,",
      "school bus transport,",
      "and a CCTV-secured campus for student safety.",
    ],
  },
  {
    id: "achievements",
    label: "Achievements",
    path: "/achievements",
    audio: "/audio/tour-achievements.mp3",
    icon: "🏆",
    description: "Results & awards",
    script: [
      "We are proud of our students' consistent academic performance",
      "in CBSE Board Examinations for Class 10 and 12.",
      "Our students have won accolades in district and state-level",
      "sports, debate, science exhibitions, and arts competitions.",
      "Our alumni have gone on to careers in medicine,",
      "engineering, law, and civil services.",
    ],
  },
  {
    id: "gallery",
    label: "Gallery",
    path: "/gallery",
    audio: "/audio/tour-gallery.mp3",
    icon: "🖼️",
    description: "Photo gallery",
    script: [
      "Our photo gallery gives you a visual tour",
      "of life at D.A.V. Public School, Pundri.",
      "Browse through images of our campus, classrooms,",
      "sports events, cultural programs, science fairs,",
      "and our students in action —",
      "learning, playing, and growing every day.",
    ],
  },
  {
    id: "contact",
    label: "Contact",
    path: "/contact",
    audio: "/audio/tour-contact.mp3",
    icon: "📞",
    description: "Get in touch",
    script: [
      "You can reach D.A.V. Public School, Pundri",
      "at our school office in Pundri, District Kaithal, Haryana.",
      "Office hours are Monday to Saturday, 8 AM to 2 PM.",
      "You can also fill out the contact form on this page",
      "and our team will get back to you shortly.",
    ],
  },
  {
    id: "farewell",
    label: "Goodbye",
    path: null,
    audio: "/audio/tour-farewell.mp3",
    icon: "🎉",
    description: "End of tour",
    script: [
      "Thank you for taking this complete tour",
      "of D.A.V. Public School, Pundri!",
      "We hope you enjoyed exploring our wonderful school.",
      "If you ever have questions, just click on me",
      "and I will be happy to help.",
      "Have a wonderful day and we look forward to welcoming you!",
    ],
  },
];

export default function TourAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);
  const [, navigate] = useLocation();

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lineTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentStep = TOUR_STEPS[stepIndex];
  const isWelcome = stepIndex === 0;
  const isFarewell = stepIndex === TOUR_STEPS.length - 1;

  const stopScroll = useCallback(() => {
    if (scrollIntervalRef.current) {
      clearInterval(scrollIntervalRef.current);
      scrollIntervalRef.current = null;
    }
  }, []);

  const startPageScroll = useCallback(() => {
    stopScroll();
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      scrollIntervalRef.current = setInterval(() => {
        const next = window.scrollY + 2.5;
        if (next >= maxScroll) {
          window.scrollTo({ top: maxScroll });
          stopScroll();
        } else {
          window.scrollTo({ top: next });
        }
      }, 30);
    }, 900);
  }, [stopScroll]);

  const startLineReveal = useCallback((lines: string[]) => {
    if (lineTimerRef.current) clearInterval(lineTimerRef.current);
    setVisibleLines(0);
    let count = 0;
    lineTimerRef.current = setInterval(() => {
      count += 1;
      setVisibleLines(count);
      if (count >= lines.length) {
        if (lineTimerRef.current) clearInterval(lineTimerRef.current);
      }
    }, 900);
  }, []);

  const playAudio = useCallback(
    (src: string, lines: string[]) => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
      startLineReveal(lines);
      if (isMuted) return;

      const audio = new Audio(src);
      audioRef.current = audio;
      audio.onplay = () => setIsSpeaking(true);
      audio.onended = () => {
        setIsSpeaking(false);
        autoAdvanceRef.current = setTimeout(() => {
          setStepIndex((prev) =>
            prev < TOUR_STEPS.length - 1 ? prev + 1 : prev
          );
        }, 1500);
      };
      audio.onerror = () => setIsSpeaking(false);
      audio.play().catch(() => setIsSpeaking(false));
    },
    [isMuted, startLineReveal]
  );

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    if (lineTimerRef.current) clearInterval(lineTimerRef.current);
    setIsSpeaking(false);
    setVisibleLines(0);
  }, []);

  useEffect(() => {
    if (!tourActive) return;
    const step = TOUR_STEPS[stepIndex];
    if (step.path !== null) {
      navigate(step.path);
      startPageScroll();
    } else {
      stopScroll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    setTimeout(() => playAudio(step.audio, step.script), 500);
  }, [stepIndex, tourActive]);

  const goToStep = (index: number) => {
    stopAudio();
    stopScroll();
    setStepIndex(index);
  };

  const openDialog = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setTourActive(false);
    setStepIndex(0);
    setTimeout(() => playAudio("/audio/davi-welcome.mp3", TOUR_STEPS[0].script), 400);
  };

  const closeDialog = () => {
    stopAudio();
    stopScroll();
    setIsOpen(false);
    setTourActive(false);
    setStepIndex(0);
  };

  const startTour = () => {
    setTourActive(true);
    goToStep(1);
  };

  const handleNext = () => {
    if (stepIndex < TOUR_STEPS.length - 1) goToStep(stepIndex + 1);
  };

  const handlePrev = () => {
    if (stepIndex > 1) goToStep(stepIndex - 1);
  };

  const toggleMute = () => {
    setIsMuted((m) => {
      if (!m) {
        if (audioRef.current) audioRef.current.pause();
        setIsSpeaking(false);
      } else {
        playAudio(currentStep.audio, currentStep.script);
      }
      return !m;
    });
  };

  useEffect(() => () => { stopAudio(); stopScroll(); }, []);

  const progressPct = tourActive && !isWelcome
    ? ((stepIndex - 1) / (TOUR_STEPS.length - 2)) * 100
    : 0;

  const scriptLines = currentStep.script;

  return (
    <>
      {/* Left side stack — Call + WhatsApp */}
      <div className="fixed bottom-24 left-4 md:bottom-20 md:left-6 z-[200] flex flex-col items-center gap-3">

        {/* Call button */}
        <motion.a
          href="tel:+917056298895"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
          title="Call School"
          className="relative flex items-center justify-center w-12 h-12 rounded-full shadow-xl bg-blue-500 hover:bg-blue-600 transition-colors"
        >
          <span className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-30" />
          <svg viewBox="0 0 24 24" className="w-6 h-6 relative z-10" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/>
          </svg>
        </motion.a>

        {/* WhatsApp button */}
        <motion.a
          href="https://wa.me/917056298895"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
          title="Chat on WhatsApp"
          className="relative flex items-center justify-center w-12 h-12 rounded-full shadow-xl bg-[#25D366] hover:bg-[#1ebe5d] transition-colors"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
          <svg viewBox="0 0 32 32" className="w-7 h-7 relative z-10" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.621 4.613 1.8 6.613L2.667 29.333l6.88-1.773A13.253 13.253 0 0016.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667zm0 24.267a11.04 11.04 0 01-5.627-1.547l-.4-.24-4.08 1.053 1.08-3.947-.267-.413A11.016 11.016 0 014.987 16c0-6.08 4.947-11.027 11.027-11.027C22.093 4.973 27.04 9.92 27.04 16c0 6.08-4.947 11.027-11.027 11.027l-.009-.093zm6.04-8.24c-.333-.16-1.947-.96-2.253-1.067-.307-.107-.52-.16-.747.16-.213.32-.84 1.067-1.04 1.28-.187.213-.387.24-.72.08-.333-.16-1.4-.52-2.667-1.653-.987-.88-1.653-1.973-1.853-2.307-.187-.333-.013-.507.147-.667.147-.147.333-.387.507-.573.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.747-1.8-1.027-2.467-.267-.64-.547-.547-.747-.56-.187-.013-.4-.013-.613-.013a1.19 1.19 0 00-.853.4c-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.467 4.827.76.32 1.36.52 1.827.667.76.24 1.467.2 2.013.12.613-.093 1.893-.773 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.627-.373z"/>
          </svg>
        </motion.a>

      </div>

      {/* Floating Robot + Chat — single stacked container, no gap */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[200] flex flex-col items-end gap-1.5">

        {/* Chat with AI pill */}
        <AnimatePresence>
          {!chatOpen && (
            <motion.button
              key="chat-pill"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              onClick={() => setChatOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full shadow-lg border border-primary/30 bg-white text-primary font-semibold text-sm whitespace-nowrap hover:bg-primary hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat with AI
            </motion.button>
          )}
        </AnimatePresence>

        {/* Tour tooltip */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="bg-white text-secondary text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg border border-border whitespace-nowrap"
            >
              👋 Click me for a tour!
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={isOpen ? () => setIsMinimized((m) => !m) : openDialog}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          animate={isOpen ? { y: 0 } : { y: [0, -8, 0] }}
          transition={{ y: { duration: 2.5, repeat: isOpen ? 0 : Infinity, ease: "easeInOut" } }}
          className="relative w-16 h-16 md:w-24 md:h-24 rounded-full focus:outline-none drop-shadow-2xl"
          aria-label="Tour Guide"
        >
          <img src="/images/tour-agent-robot.png" alt="Davi" className="w-full h-full object-contain" />

          <motion.div
            className="absolute -inset-1 rounded-full blur-md -z-10"
            animate={
              isSpeaking
                ? { scale: [1, 1.45, 1.1, 1.45, 1], opacity: [0.7, 1, 0.7, 1, 0.7], backgroundColor: ["#3b82f688", "#60a5facc", "#3b82f688"] }
                : { scale: [1, 1.2, 1], opacity: [0.35, 0.65, 0.35], backgroundColor: ["#60a5fa33", "#60a5fa55", "#60a5fa33"] }
            }
            transition={{ duration: isSpeaking ? 0.42 : 2.5, repeat: Infinity, ease: "easeInOut" }}
          />

          <AnimatePresence>
            {isSpeaking && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute -top-1 -left-1 bg-primary rounded-full w-6 h-6 flex items-center justify-center shadow"
              >
                <SoundWave />
              </motion.div>
            )}
          </AnimatePresence>

          {tourActive && !isWelcome && (
            <div className="absolute -bottom-1 -right-1 bg-secondary text-white text-[10px] font-bold rounded-full w-6 h-6 flex items-center justify-center shadow border-2 border-white">
              {stepIndex}/{TOUR_STEPS.length - 2}
            </div>
          )}
        </motion.button>
      </div>

      {/* Dialog */}
      <AnimatePresence>
        {isOpen && (
          <>

            <motion.div
              className="fixed bottom-24 right-4 md:bottom-36 md:right-6 z-[199] w-[calc(100vw-2rem)] max-w-80"
              initial={{ opacity: 0, scale: 0.7, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 40 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
            >
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-border">

                {/* Progress bar */}
                {tourActive && !isWelcome && (
                  <motion.div
                    className="h-1 bg-primary origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: progressPct / 100 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    style={{ transformOrigin: "left" }}
                  />
                )}

                {/* Header */}
                <div className="bg-gradient-to-r from-secondary to-[#0a1840] px-5 pt-4 pb-4 flex items-end gap-3 relative">
                  <button onClick={closeDialog} className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" aria-label="Close">
                    <X className="w-4 h-4" />
                  </button>
                  <button onClick={toggleMute} className="absolute top-3 right-12 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" aria-label={isMuted ? "Unmute" : "Mute"}>
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  {tourActive && (
                    <button onClick={() => setIsMinimized((m) => !m)} className="absolute top-3 right-[5.5rem] w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" aria-label="Minimize">
                      {isMinimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  )}

                  {/* Robot */}
                  <motion.div
                    className="w-16 h-16 shrink-0 -mb-2"
                    animate={
                      isSpeaking
                        ? { rotate: [-4, 4, -2, 3, -4], y: [0, -3, 0, -2, 0] }
                        : { rotate: [-3, 3, -3] }
                    }
                    transition={{ duration: isSpeaking ? 0.4 : 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <img src="/images/tour-agent-robot.png" alt="Davi" className="w-full h-full object-contain drop-shadow-lg" />
                  </motion.div>

                  <div className="pb-2 flex-1 min-w-0">
                    <p className="text-[10px] text-white/60 font-medium uppercase tracking-wider mb-0.5">
                      {tourActive && !isWelcome ? `Step ${stepIndex} of ${TOUR_STEPS.length - 2}` : "DAV Guide"}
                    </p>
                    <h3 className="text-white font-bold text-base leading-tight">
                      {isWelcome ? "Hello! I'm Davi 👋" : `${currentStep.icon} ${currentStep.label}`}
                    </h3>
                    {!isWelcome && (
                      <p className="text-white/70 text-xs mt-0.5">{currentStep.description}</p>
                    )}
                    <AnimatePresence>
                      {isSpeaking && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 mt-1">
                          <SpeakingDots />
                          <span className="text-[10px] text-primary font-semibold">Speaking...</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Body */}
                <AnimatePresence initial={false}>
                  {!isMinimized && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      {/* Welcome screen */}
                      {isWelcome && (
                        <div className="px-5 py-5">
                          {/* Script lines */}
                          <div className="bg-accent rounded-2xl px-4 py-3 mb-4 min-h-[80px]">
                            <div className="flex flex-col gap-1">
                              {scriptLines.map((line, i) => (
                                <AnimatePresence key={i}>
                                  {i < visibleLines && (
                                    <motion.p
                                      initial={{ opacity: 0, y: 6 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ duration: 0.35 }}
                                      className={`text-sm leading-relaxed ${i === visibleLines - 1 ? "text-secondary font-semibold" : "text-muted-foreground"}`}
                                    >
                                      {line}
                                    </motion.p>
                                  )}
                                </AnimatePresence>
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-col gap-2.5">
                            <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 font-semibold flex items-center gap-2 shadow-md shadow-primary/30" onClick={startTour}>
                              <MapPin className="w-4 h-4" />
                              Start Guided Tour
                            </Button>
                            <Button variant="outline" className="w-full rounded-xl h-11 font-semibold flex items-center gap-2 border-border text-secondary" onClick={closeDialog}>
                              <ArrowLeft className="w-4 h-4" />
                              Maybe Later
                            </Button>
                          </div>
                        </div>
                      )}

                      {/* Tour in progress */}
                      {tourActive && !isWelcome && !isFarewell && (
                        <div className="px-5 py-4">
                          {/* Script lines */}
                          <div className="bg-accent rounded-2xl px-4 py-3 mb-4 min-h-[100px] max-h-[160px] overflow-y-auto scrollbar-none">
                            <div className="flex flex-col gap-1">
                              {scriptLines.map((line, i) => (
                                <AnimatePresence key={`${stepIndex}-${i}`}>
                                  {i < visibleLines && (
                                    <motion.p
                                      key={`line-${i}`}
                                      initial={{ opacity: 0, x: -8 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className={`text-sm leading-relaxed ${
                                        i === visibleLines - 1
                                          ? "text-secondary font-semibold"
                                          : "text-muted-foreground"
                                      }`}
                                    >
                                      {line}
                                    </motion.p>
                                  )}
                                </AnimatePresence>
                              ))}
                            </div>
                          </div>

                          {/* Nav buttons */}
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              className="flex-1 rounded-xl h-10 font-semibold flex items-center justify-center gap-1.5 border-border text-secondary text-sm"
                              onClick={handlePrev}
                              disabled={stepIndex <= 1}
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              Prev
                            </Button>
                            <Button
                              className="flex-1 rounded-xl h-10 font-semibold flex items-center justify-center gap-1.5 bg-primary hover:bg-primary/90 text-white text-sm shadow shadow-primary/30"
                              onClick={handleNext}
                            >
                              Next
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                          <button onClick={closeDialog} className="w-full mt-2 text-[11px] text-muted-foreground hover:text-secondary transition-colors py-1">
                            End Tour
                          </button>
                        </div>
                      )}

                      {/* Farewell */}
                      {isFarewell && (
                        <div className="px-5 py-5">
                          {/* Script lines */}
                          <div className="bg-green-50 border border-green-100 rounded-2xl px-4 py-3 mb-4 min-h-[100px]">
                            <div className="flex flex-col gap-1">
                              {scriptLines.map((line, i) => (
                                <AnimatePresence key={i}>
                                  {i < visibleLines && (
                                    <motion.p
                                      key={`fare-${i}`}
                                      initial={{ opacity: 0, x: -8 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className={`text-sm leading-relaxed ${
                                        i === visibleLines - 1
                                          ? "text-secondary font-semibold"
                                          : "text-muted-foreground"
                                      }`}
                                    >
                                      {line}
                                    </motion.p>
                                  )}
                                </AnimatePresence>
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-10 font-semibold text-sm" onClick={() => goToStep(1)}>
                              🔁 Restart Tour
                            </Button>
                            <Button variant="outline" className="w-full rounded-xl h-10 font-semibold text-sm border-border text-secondary" onClick={closeDialog}>
                              Close
                            </Button>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ChatBot dialog — controlled from this same stack */}
      <ChatBot isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
}

function SoundWave() {
  return (
    <div className="flex items-center gap-[2px]">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block w-[2px] bg-white rounded-full"
          animate={{ height: ["3px", "10px", "3px"] }}
          transition={{ duration: 0.45, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function SpeakingDots() {
  return (
    <div className="flex items-end gap-[3px]">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block w-1.5 h-1.5 rounded-full bg-primary"
          animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
