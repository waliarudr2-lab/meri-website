import PageHero from "@/components/layout/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Download, FileText, Bell, FileArchive } from "lucide-react";

export default function Notices() {
  const notices = [
    { id: 1, date: "15 Mar 2025", title: "Admissions Open for Session 2026-27", desc: "Registration forms are now available online and at the school reception. Last date to apply is 10th April.", isNew: true },
    { id: 2, date: "10 Mar 2025", title: "Annual Sports Day Schedule", desc: "The Annual Sports Day will be held on 25th March. All students are requested to participate in their respective house colors.", isNew: true },
    { id: 3, date: "05 Mar 2025", title: "Class X & XII Board Exam Guidelines", desc: "Important guidelines and date sheet for upcoming CBSE board examinations. Please read carefully.", isNew: false },
    { id: 4, date: "28 Feb 2025", title: "Holiday on account of Maha Shivratri", desc: "The school will remain closed on 2nd March on account of Maha Shivratri.", isNew: false },
    { id: 5, date: "20 Feb 2025", title: "Parent-Teacher Meeting (PTM)", desc: "PTM for classes Nursery to VIII is scheduled for 25th February from 9:00 AM to 12:00 Noon.", isNew: false },
  ];

  const downloads = [
    { title: "Admission Form 2026-27", category: "Forms", icon: FileText, size: "1.2 MB" },
    { title: "Fee Structure 2026-27", category: "Circulars", icon: FileText, size: "450 KB" },
    { title: "Academic Calendar", category: "Date Sheets", icon: Calendar, size: "2.1 MB" },
    { title: "Syllabus - Class IX", category: "Syllabus", icon: FileArchive, size: "3.5 MB" },
    { title: "Syllabus - Class X", category: "Syllabus", icon: FileArchive, size: "3.2 MB" },
    { title: "School Transport Route Map", category: "Circulars", icon: FileText, size: "800 KB" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title="Notices & Downloads" 
        breadcrumb={[{ label: "Notices" }]} 
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Notice Board */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <Bell className="w-6 h-6 text-primary" />
                <h2 className="text-3xl font-serif font-bold text-secondary">Notice Board</h2>
              </div>
              
              <div className="space-y-4">
                {notices.map((notice) => (
                  <Card key={notice.id} className="border-border hover:border-primary/30 hover:shadow-md transition-all bg-white relative overflow-hidden">
                    {notice.isNew && (
                      <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
                        NEW
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 text-sm text-primary font-medium mb-2">
                        <Calendar className="w-4 h-4" /> {notice.date}
                      </div>
                      <h3 className="text-lg font-bold text-secondary mb-2 pr-12">{notice.title}</h3>
                      <p className="text-muted-foreground text-sm">{notice.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Downloads Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-8">
                <Download className="w-6 h-6 text-primary" />
                <h2 className="text-3xl font-serif font-bold text-secondary">Downloads</h2>
              </div>

              <div className="bg-accent rounded-2xl p-6 border border-border shadow-sm">
                <div className="space-y-4">
                  {downloads.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl border border-border/50 hover:border-primary/30 transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <item.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-secondary leading-tight">{item.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] uppercase font-bold text-muted-foreground bg-accent px-2 py-0.5 rounded">{item.category}</span>
                            <span className="text-xs text-muted-foreground">{item.size}</span>
                          </div>
                        </div>
                      </div>
                      <a href="#" download className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                        <Download className="w-4 h-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
