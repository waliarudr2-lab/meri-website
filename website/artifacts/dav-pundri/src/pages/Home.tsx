import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronRight, GraduationCap, Users, BookOpen, Trophy, ArrowRight, Download, Calendar, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Animated Counter Component
function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const totalSteps = 60;
      const stepTime = (duration * 1000) / totalSteps;
      const increment = end / totalSteps;
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setDisplayValue(end);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, stepTime);
      
      return () => clearInterval(timer);
    }
  }, [inView, value, duration]);

  return <span ref={ref}>{displayValue}</span>;
}

const heroSlides = [
  "/images/hero-bg.png",
  "/images/hero-entrance.jpg",
];

export default function Home() {
  const [newsRef] = useEmblaCarousel({ loop: true, align: "start" }, [
    // Auto-scroll could be added here with a plugin
  ]);

  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setHeroSlide((s) => (s + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const notices = [
    { id: 1, date: "15 Mar 2025", title: "Admissions Open for Session 2026-27", desc: "Registration forms are now available online and at the school reception." },
    { id: 2, date: "10 Mar 2025", title: "Annual Sports Day Schedule", desc: "The Annual Sports Day will be held on 25th March. All students are requested to participate." },
    { id: 3, date: "05 Mar 2025", title: "Class X & XII Board Exam Guidelines", desc: "Important guidelines and date sheet for upcoming CBSE board examinations." },
    { id: 4, date: "28 Feb 2025", title: "Science Exhibition Winners", desc: "Congratulations to our students for securing 1st position at the District Science Fair." },
  ];

  const quickLinks = [
    { title: "Admissions", icon: Users, href: "/admission", color: "bg-blue-100 text-blue-700" },
    { title: "Academics", icon: BookOpen, href: "/academics", color: "bg-green-100 text-green-700" },
    { title: "Faculty", icon: GraduationCap, href: "/faculty", color: "bg-purple-100 text-purple-700" },
    { title: "Achievements", icon: Trophy, href: "/achievements", color: "bg-orange-100 text-orange-700" },
  ];

  const facilities = [
    { title: "Modern Science Labs", image: "/images/facility-science.jpg" },
    { title: "Extensive Library", image: "/images/facility-library.jpg" },
    { title: "Smart Classrooms", image: "/images/facility-classroom.jpg" },
    { title: "Vast Sports Ground", image: "/images/facility-sports.jpg" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.img
              key={heroSlide}
              src={heroSlides[heroSlide]}
              alt="DAV Public School Pundri Campus"
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1 }}
              transition={{ opacity: { duration: 1.2, ease: "easeInOut" }, scale: { duration: 5, ease: "easeOut" } }}
            />
          </AnimatePresence>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 60% 70% at 0% 100%, rgba(10, 24, 64, 0.75) 0%, rgba(10, 24, 64, 0.45) 35%, rgba(10, 24, 64, 0) 65%)',
            }}
          ></div>

          {/* Slideshow indicator dots */}
          <div className="absolute bottom-6 right-6 z-20 flex gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === heroSlide ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
        
        <div className="relative container mx-auto px-4 md:px-8 h-full flex flex-col justify-end items-start pt-20 pb-16 md:pb-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/90 text-primary-foreground text-sm font-semibold backdrop-blur-sm border border-primary-foreground/20">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              Admissions Open 2026-27
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight drop-shadow-lg">
              Empowering Minds,<br />
              <span className="text-primary">Enriching</span> Futures.
            </h1>
            
            <div className="flex flex-wrap gap-4 pt-6">
              <Link href="/admission">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 text-lg h-14">
                  Apply Now
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm rounded-full px-8 text-lg h-14">
                  Discover More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Facts / Stats */}
      <section className="py-12 bg-background relative z-10 -mt-16 container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { label: "Established", value: 1886, suffix: "" },
            { label: "Students", value: 2126, suffix: "+" },
            { label: "Teachers", value: 72, suffix: "+" },
            { label: "Pass Rate", value: 100, suffix: "%" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card className="border-none shadow-lg bg-white overflow-hidden group">
                <CardContent className="p-6 md:p-8 text-center relative">
                  <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                  <h3 className="text-3xl md:text-5xl font-serif font-bold text-secondary mb-2 relative z-10">
                    <AnimatedCounter value={stat.value} />{stat.suffix}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground font-medium relative z-10">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Welcome & Principal */}
      <section className="py-16 md:py-24 bg-accent">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm">
                <span className="w-8 h-0.5 bg-primary"></span>
                Welcome to DAV Pundri
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary">
                Nurturing Excellence Through Values & Innovation
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                At DAV Public School, Pundri, we believe in holistic development. We seamlessly blend the rich cultural heritage of the Vedic philosophy with modern technological advancements to create a dynamic learning environment.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is to foster intellectual curiosity, moral integrity, and social responsibility in every child, preparing them to face the challenges of the 21st century with confidence and compassion.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                Read Our Story <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary rounded-2xl transform translate-x-4 translate-y-4"></div>
                <Card className="relative border-none shadow-xl rounded-2xl overflow-hidden bg-white z-10">
                  <CardContent className="p-0 sm:flex">
                    <div className="sm:w-2/5 shrink-0 bg-muted">
                      <img src="/images/principal.jpg" alt="Principal" className="w-full h-full object-cover min-h-[300px] object-top" />
                    </div>
                    <div className="p-6 md:p-8 sm:w-3/5 flex flex-col justify-center">
                      <h3 className="text-xl font-serif font-bold text-secondary mb-1">Principal's Message</h3>
                      <h4 className="text-primary font-medium mb-4">Mrs. Sadhana Bakshi</h4>
                      <blockquote className="text-sm text-muted-foreground italic mb-6 leading-relaxed relative">
                        <span className="absolute -top-4 -left-2 text-4xl text-primary/20 font-serif">"</span>
                        Education is not just about academic brilliance, but about building character. We strive to provide an environment where every child's potential is recognized and nurtured.
                        <span className="absolute -bottom-4 -right-2 text-4xl text-primary/20 font-serif">"</span>
                      </blockquote>
                      <Link href="/faculty" className="text-sm font-semibold text-secondary hover:text-primary transition-colors flex items-center gap-1">
                        Read Full Message <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest News & Quick Links */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Notices Carousel */}
            <div className="lg:w-2/3">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
                    <span className="w-8 h-0.5 bg-primary"></span>
                    Updates
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-secondary">Notice Board</h2>
                </div>
                <Link href="/notices">
                  <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">View All</Button>
                </Link>
              </div>
              
              <div className="overflow-hidden" ref={newsRef}>
                <div className="flex -ml-4">
                  {notices.map((notice) => (
                    <div key={notice.id} className="flex-[0_0_100%] sm:flex-[0_0_50%] pl-4">
                      <Card className="h-full border border-border hover:border-primary/50 transition-colors hover:shadow-md">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-2 text-sm text-primary font-medium mb-3">
                            <Calendar className="w-4 h-4" /> {notice.date}
                          </div>
                          <h3 className="text-lg font-bold text-secondary mb-2 line-clamp-2">{notice.title}</h3>
                          <p className="text-muted-foreground text-sm line-clamp-3 mb-4">{notice.desc}</p>
                          <Link href="/notices" className="text-sm font-semibold text-secondary hover:text-primary flex items-center gap-1">
                            Read More <ChevronRight className="w-4 h-4" />
                          </Link>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links Grid */}
            <div className="lg:w-1/3">
              <h2 className="text-2xl font-serif font-bold text-secondary mb-8">Explore</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {quickLinks.map((link, i) => (
                  <Link key={i} href={link.href}>
                    <div className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all group bg-white cursor-pointer">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${link.color} group-hover:scale-110 transition-transform`}>
                        <link.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-secondary group-hover:text-primary transition-colors">{link.title}</h3>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Facilities Preview */}
      <section className="py-16 md:py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
              <span className="w-8 h-0.5 bg-primary"></span>
              Campus Life
              <span className="w-8 h-0.5 bg-primary"></span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">World-Class Infrastructure</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer rounded-xl overflow-hidden relative"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={facility.image} 
                    alt={facility.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-lg font-bold text-white mb-2">{facility.title}</h3>
                  <div className="w-10 h-1 bg-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/infrastructure">
              <Button variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-secondary rounded-full px-8">
                View All Facilities
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-foreground mb-2">Ready to Shape Your Child's Future?</h2>
              <p className="text-primary-foreground/90 font-medium">Join the DAV family today. Admissions are now open for the upcoming session.</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start shrink-0">
              <Link href="/contact">
                <Button variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-primary rounded-full px-6">
                  Contact Us
                </Button>
              </Link>
              <Link href="/admission">
                <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 shadow-lg">
                  Apply Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
