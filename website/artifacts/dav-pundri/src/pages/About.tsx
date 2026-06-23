import PageHero from "@/components/layout/PageHero";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Star, Globe, Sparkles, Award, Building2, Monitor, Trophy, GraduationCap } from "lucide-react";

export default function About() {
  const milestones = [
    { year: "1886", title: "Foundation", desc: "DAV Public School was established in Pundri with a small cohort of students.", icon: Sparkles },
    { year: "1995", title: "CBSE Affiliation", desc: "Received formal affiliation from the Central Board of Secondary Education up to Class X.", icon: Award },
    { year: "2002", title: "Senior Secondary", desc: "Upgraded to Senior Secondary level offering Science, Commerce, and Arts streams.", icon: GraduationCap },
    { year: "2010", title: "Infrastructure Expansion", desc: "Inauguration of the new science block and modern library facilities.", icon: Building2 },
    { year: "2018", title: "Digital Integration", desc: "Introduction of smart classrooms and comprehensive digital learning tools.", icon: Monitor },
    { year: "2024", title: "40 Years of Excellence", desc: "Celebrating four decades of educational leadership in the Kaithal district.", icon: Trophy },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title="About Us" 
        breadcrumb={[{ label: "About Us" }]} 
      />

      {/* History & Philosophy */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm">
                <span className="w-8 h-0.5 bg-primary"></span>
                Our History
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary">
                A Legacy of Educational Excellence Since 1886
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Established under the aegis of the DAV College Managing Committee, New Delhi, DAV Public School, Pundri has been a beacon of knowledge in Kaithal district for four decades. 
              </p>
              <p className="text-muted-foreground leading-relaxed">
                What started as a modest endeavor to bring quality education to the region has blossomed into a premier institution serving over 2,100 students. Our journey is marked by a steadfast commitment to Maharishi Dayanand Saraswati's vision of integrating classical Vedic values with modern scientific temper.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
            >
              <img 
                src="/images/hero-bg.png" 
                alt="School History" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[3/4] lg:order-1 order-2"
            >
              <img 
                src="/images/maharishi-dayanand.png" 
                alt="Maharishi Dayanand Saraswati" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                <h3 className="text-white font-serif font-bold text-xl">Maharishi Dayanand Saraswati</h3>
                <p className="text-white/80 text-sm">Our Guiding Light</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 lg:order-2 order-1"
            >
              <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm">
                <span className="w-8 h-0.5 bg-primary"></span>
                DAV Philosophy
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary">
                Rooted in Values, Ready for the Future
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The DAV movement was founded on the principle that true education must harmonize the rich cultural heritage of India with the empirical knowledge of the West. We don't just teach subjects; we build character.
              </p>
              <ul className="space-y-4 mt-6">
                {[
                  "Fostering a strong sense of moral and ethical responsibility.",
                  "Encouraging scientific inquiry and rational thinking.",
                  "Promoting physical fitness alongside mental agility.",
                  "Cultivating respect for Indian culture and traditions."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-secondary font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-24 bg-accent">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-lg bg-white overflow-hidden group">
              <CardContent className="p-8 md:p-12 relative">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-secondary mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be a premier institution of learning that nurtures global citizens who are intellectually competent, spiritually elevated, and socially responsible, ready to contribute meaningfully to a rapidly changing world.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-secondary text-secondary-foreground overflow-hidden group">
              <CardContent className="p-8 md:p-12 relative">
                <div className="w-16 h-16 bg-white/10 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">Our Mission</h3>
                <p className="text-white/80 leading-relaxed">
                  To provide a holistic and progressive education that stimulates curiosity, fosters creativity, and instills a lifelong love for learning, while remaining deeply anchored in the timeless Vedic values.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background via-accent/20 to-background relative overflow-hidden">
        {/* Decorative background blobs */}
        <div className="absolute top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-20 -right-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 md:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
              <span className="w-8 h-0.5 bg-primary"></span>
              Milestones
              <span className="w-8 h-0.5 bg-primary"></span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary">Our Journey Through Time</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">Four decades of dedication, growth, and educational excellence.</p>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            {/* Animated Center Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-border/40 transform md:-translate-x-1/2 rounded-full overflow-hidden">
              <motion.div
                initial={{ height: "0%" }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="w-full bg-gradient-to-b from-primary via-primary/80 to-secondary rounded-full"
              />
            </div>

            <div className="space-y-16 relative">
              {milestones.map((milestone, i) => {
                const Icon = milestone.icon;
                const isLeft = i % 2 === 0;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                    className={`flex items-center flex-col md:flex-row ${isLeft ? '' : 'md:flex-row-reverse'}`}
                  >
                    <div className="w-full md:w-1/2 px-12 md:px-12 relative">
                      {/* Animated Dot with pulse - desktop */}
                      <div className={`absolute top-1/2 -mt-6 z-10 hidden md:block ${isLeft ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'}`}>
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true, margin: "-80px" }}
                          transition={{ duration: 0.6, delay: 0.4, type: "spring", stiffness: 200 }}
                          className="relative"
                        >
                          <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping"></span>
                          <span className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-primary to-orange-600 shadow-lg shadow-primary/40 border-4 border-background">
                            <Icon className="w-5 h-5 text-white" />
                          </span>
                        </motion.div>
                      </div>

                      {/* Mobile dot */}
                      <div className="absolute top-6 left-[11px] -translate-x-1/2 z-10 md:hidden">
                        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping"></span>
                        <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-primary to-orange-600 shadow-lg shadow-primary/40 border-4 border-background">
                          <Icon className="w-4 h-4 text-white" />
                        </span>
                      </div>

                      <motion.div
                        whileHover={{ y: -6, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Card className="border-none shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 bg-white/90 backdrop-blur-sm overflow-hidden group relative">
                          {/* Hover gradient bar */}
                          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>

                          <CardContent className="p-6 md:p-7">
                            <div className="flex items-center gap-3 mb-3">
                              <motion.span
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                className="text-3xl md:text-4xl font-serif font-extrabold bg-gradient-to-br from-primary to-orange-600 bg-clip-text text-transparent leading-none"
                              >
                                {milestone.year}
                              </motion.span>
                              <span className="md:hidden flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <Icon className="w-4 h-4 text-primary" />
                              </span>
                            </div>
                            <h4 className="text-lg md:text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors">{milestone.title}</h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">{milestone.desc}</p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </div>
                    <div className="w-full md:w-1/2 hidden md:block"></div>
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
