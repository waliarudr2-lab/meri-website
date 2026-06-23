import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="container px-4 md:px-8 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* About */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <img src="/images/dav-logo.png" alt="DAV Logo" className="w-16 h-16 object-contain bg-white rounded-full p-1" />
              <div>
                <h3 className="font-serif font-bold text-xl leading-tight">DAV Public<br />School</h3>
              </div>
            </Link>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed">
              Rooted in Vedic values and dedicated to academic excellence. Empowering students in Pundri since 1886 to become responsible global citizens.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/davpublicschoolpundri/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/davschoolpundri/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@davpundri3309" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-primary">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3" /> About Us</Link></li>
              <li><Link href="/admission" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Admission Process</Link></li>
              <li><Link href="/academics" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Academics</Link></li>
              <li><Link href="/infrastructure" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Infrastructure</Link></li>
              <li><Link href="/gallery" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Photo Gallery</Link></li>
              <li><Link href="/notices" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Notices & Circulars</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-primary">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-secondary-foreground/80 leading-relaxed">
                  Habri Road & Karnal Road,<br />
                  Pundri, Kaithal,<br />
                  Haryana - 136026
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+917056298895" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">+91 70562 98895</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:davpundri.ktl@gmail.com" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">davpundri.ktl@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-primary">Find Us</h4>
            <div className="w-full h-48 rounded-lg overflow-hidden border-2 border-secondary-foreground/10">
              <iframe 
                src="https://maps.google.com/maps?q=Pundri,Kaithal,Haryana&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="DAV Public School Location"
              ></iframe>
            </div>
          </div>

        </div>

        <div className="border-t border-secondary-foreground/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-sm text-secondary-foreground/60">
            &copy; {new Date().getFullYear()} DAV Public School, Pundri. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-secondary-foreground/60">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-use" className="hover:text-primary transition-colors">Terms of Use</Link>
            <Link href="/sitemap" className="hover:text-primary transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
