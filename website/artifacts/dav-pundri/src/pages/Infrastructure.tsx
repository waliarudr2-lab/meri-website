import PageHero from "@/components/layout/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Infrastructure() {
  const facilities = [
    { title: "Science Laboratories", image: "/images/facility-science.jpg", desc: "State-of-the-art Physics, Chemistry, and Biology labs equipped with the latest apparatus for practical learning." },
    { title: "Library & Resource Center", image: "/images/facility-library.jpg", desc: "A vast collection of over 10,000 books, journals, and digital resources in a quiet, conducive environment." },
    { title: "Smart Classrooms", image: "/images/facility-classroom.jpg", desc: "Digitally enabled classrooms with interactive boards to make learning engaging and visually rich." },
    { title: "Sports Complex", image: "/images/facility-sports.jpg", desc: "Expansive playgrounds for cricket, football, athletics, and dedicated courts for basketball and badminton." },
    { title: "Computer Lab", image: "/images/facility-classroom.png", desc: "Modern computer labs with high-speed internet to impart crucial digital skills to students." },
    { title: "Auditorium", image: "/images/hero-school.png", desc: "A spacious, fully air-conditioned auditorium for cultural events, seminars, and morning assemblies." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title="Infrastructure" 
        breadcrumb={[{ label: "Campus" }, { label: "Infrastructure" }]} 
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-4">A Campus Designed for Excellence</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Our infrastructure is thoughtfully designed to provide a safe, stimulating, and comfortable environment that fosters academic and extracurricular growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full overflow-hidden border-border hover:shadow-xl transition-all group bg-white">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={facility.image} 
                      alt={facility.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardContent className="p-6 relative">
                    <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">{facility.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{facility.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
