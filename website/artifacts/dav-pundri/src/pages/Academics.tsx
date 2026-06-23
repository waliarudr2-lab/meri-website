import PageHero from "@/components/layout/PageHero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Brain, Download, GraduationCap, Microscope, Palette, Calculator, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Academics() {
  const streams = [
    {
      title: "Science (Medical)",
      short: "PCB",
      icon: Microscope,
      subjects: ["Physics", "Chemistry", "Biology", "English", "Physical Ed. / IP"]
    },
    {
      title: "Science (Non-Medical)",
      short: "PCM",
      icon: Calculator,
      subjects: ["Physics", "Chemistry", "Mathematics", "English", "Computer Sci. / PE"]
    },
    {
      title: "Commerce",
      short: "COM",
      icon: Brain,
      subjects: ["Accountancy", "Business Studies", "Economics", "English", "Maths / PE"]
    },
    {
      title: "Humanities / Arts",
      short: "ART",
      icon: Palette,
      subjects: ["History", "Political Science", "Geography", "English", "Hindi / PE"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title="Academics" 
        breadcrumb={[{ label: "Academics" }]} 
      />

      {/* Curriculum Approach */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
              <span className="w-8 h-0.5 bg-primary"></span>
              Our Approach
              <span className="w-8 h-0.5 bg-primary"></span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-6">CBSE Curriculum & Pedagogy</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We follow the curriculum prescribed by the Central Board of Secondary Education (CBSE), New Delhi. Our pedagogy shifts the focus from rote learning to conceptual understanding, critical thinking, and practical application.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Pre-Primary", grade: "Nursery - UKG", desc: "Play-way method, focusing on motor skills, social interaction, and basic cognition." },
              { title: "Primary", grade: "Classes I - V", desc: "Activity-based learning, foundational literacy, numeracy, and environmental awareness." },
              { title: "Middle", grade: "Classes VI - VIII", desc: "Project-based learning, developing analytical skills, and exploring diverse subjects." },
              { title: "Secondary", grade: "Classes IX - X", desc: "Rigorous academic focus, board exam preparation, career counseling." }
            ].map((stage, i) => (
              <Card key={i} className="border-border shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-bold text-secondary">{stage.title}</CardTitle>
                  <p className="text-sm font-semibold text-primary">{stage.grade}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{stage.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Secondary Streams */}
      <section className="py-16 md:py-24 bg-accent">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-secondary">Senior Secondary (XI - XII) Streams</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Comprehensive specialized tracks preparing students for higher education and competitive examinations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {streams.map((stream, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full border-none shadow-md overflow-hidden bg-white">
                  <div className="h-2 bg-primary"></div>
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <stream.icon className="w-8 h-8 text-secondary" />
                      <span className="text-xs font-bold px-2 py-1 bg-secondary text-white rounded">{stream.short}</span>
                    </div>
                    <CardTitle className="text-xl font-bold text-secondary">{stream.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {stream.subjects.map((sub, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div>
                          {sub}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Results & Calendar */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Results */}
            <div>
              <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
                <span className="w-8 h-0.5 bg-primary"></span>
                Excellence
              </div>
              <h2 className="text-3xl font-serif font-bold text-secondary mb-8">Board Results 2024</h2>
              
              <div className="space-y-6">
                <div className="bg-white border border-border rounded-xl p-6 shadow-sm flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-secondary">Class XII</h4>
                    <p className="text-muted-foreground text-sm">Pass Percentage</p>
                  </div>
                  <div className="text-4xl font-bold text-primary">100%</div>
                </div>
                <div className="bg-white border border-border rounded-xl p-6 shadow-sm flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-secondary">Class X</h4>
                    <p className="text-muted-foreground text-sm">Pass Percentage</p>
                  </div>
                  <div className="text-4xl font-bold text-primary">100%</div>
                </div>
                <div className="bg-secondary text-white rounded-xl p-6 shadow-sm">
                  <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" /> Top Performers
                  </h4>
                  <ul className="space-y-3 mt-4">
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span>Ananya Sharma (Science)</span>
                      <span className="font-bold text-primary">98.4%</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span>Rahul Verma (Commerce)</span>
                      <span className="font-bold text-primary">97.2%</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span>Priya Singh (Class X)</span>
                      <span className="font-bold text-primary">99.0%</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Downloads / Calendar */}
            <div>
              <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
                <span className="w-8 h-0.5 bg-primary"></span>
                Resources
              </div>
              <h2 className="text-3xl font-serif font-bold text-secondary mb-8">Academic Resources</h2>
              
              <Card className="border-border shadow-sm mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-secondary mb-4">Syllabus & Curriculum</h3>
                  <div className="space-y-3">
                    {["Primary Wing (I-V)", "Middle Wing (VI-VIII)", "Secondary (IX-X)", "Senior Secondary (XI-XII)"].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                        <span className="font-medium text-secondary">{item} Syllabus</span>
                        <a href="#" download className="text-primary hover:text-secondary transition-colors p-2 bg-white rounded-md shadow-sm">
                          <Download className="w-4 h-4" />
                        </a>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border shadow-sm">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-secondary mb-4">Academic Calendar</h3>
                  <p className="text-sm text-muted-foreground mb-4">Download the comprehensive academic calendar for session 2026-27 including term exams, holidays, and events.</p>
                  <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" /> Download Calendar PDF
                  </Button>
                </CardContent>
              </Card>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
