import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Mail, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about" },
  { title: "Achievements", href: "/achievements" },
  { title: "Academics", href: "/academics" },
  { title: "Facilities", href: "/infrastructure" },
  { title: "Gallery", href: "/gallery" },
  { title: "Admission", href: "/admission" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col shadow-sm transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-secondary text-secondary-foreground py-2 px-4 md:px-8 text-xs font-medium flex justify-between items-center">
        <div className="flex gap-3 md:gap-4">
          <a href="tel:+917056298895" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Phone className="w-3 h-3" />
            <span className="hidden xs:inline">+91 70562 98895</span>
            <span className="xs:hidden">Call Us</span>
          </a>
          <a href="mailto:davpundri.ktl@gmail.com" className="hidden sm:flex items-center gap-1.5 hover:text-primary transition-colors">
            <Mail className="w-3 h-3" /> davpundri.ktl@gmail.com
          </a>
        </div>
        <div className="flex gap-3 md:gap-4">
          <span className="hidden sm:inline">Affiliation No: 530264</span>
          <span className="hidden md:inline">School Code: 40251</span>
        </div>
      </div>

      {/* Main Nav Row: Logo | Nav Items | Apply Now */}
      <div
        className={`transition-all duration-500 ${isScrolled ? "py-2" : "py-3"} px-4 md:px-6 flex items-center gap-2 backdrop-blur-2xl backdrop-saturate-200 border-b ${
          isScrolled
            ? "bg-white/40 shadow-lg border-white/40"
            : "bg-background border-border"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img src="/images/dav-logo.png" alt="DAV Logo" className="w-9 h-9 md:w-12 md:h-12 object-contain drop-shadow-md" />
          <div className="flex flex-col">
            <h1 className="font-serif font-bold text-sm md:text-lg text-secondary leading-tight whitespace-nowrap">
              D.A.V. Public School
            </h1>
            <span className="text-[9px] md:text-xs text-muted-foreground font-medium tracking-wide uppercase hidden sm:block">
              Pundri, Kaithal (Haryana)
            </span>
          </div>
        </Link>

        {/* Desktop Nav — centered */}
        <nav className="hidden md:flex flex-1 items-center justify-center">
          <ul className="flex items-center gap-0.5 lg:gap-1">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className={`block px-2.5 lg:px-4 py-1.5 text-xs lg:text-sm font-medium rounded-full border-2 transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-primary text-white border-primary shadow-md"
                        : "text-secondary border-secondary/30 hover:text-primary hover:border-primary hover:bg-primary/5"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right side: Apply Now + Hamburger */}
        <div className="flex items-center gap-2 shrink-0 ml-auto md:ml-0">
          <Link href="/admission" className="hidden md:block">
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-4 lg:px-6 text-sm shadow-lg whitespace-nowrap">
              Apply Now
            </Button>
          </Link>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen((m) => !m)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-border bg-white shadow-sm text-secondary hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white border-b border-border shadow-xl"
          >
            <ul className="flex flex-col px-4 py-3 gap-1">
              {navItems.map((item) => {
                const isActive = location === item.href;
                return (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-primary text-white shadow-sm"
                          : "text-secondary hover:bg-accent hover:text-primary"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2 pb-1">
                <Link href="/admission">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl h-11">
                    Apply Now
                  </Button>
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
