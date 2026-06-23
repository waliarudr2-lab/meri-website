import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function Faculty() {
  const [searchTerm, setSearchTerm] = useState("");

  const principal = {
    name: "Mrs. Sadhana Bakshi",
    role: "Principal",
    qualifications: "Ph.D. in Education, M.Sc. Physics, M.Ed.",
    image: "/images/principal.jpg",
    message: "A dedicated educationist with over 25 years of experience in academic leadership. Mrs. Bakshi envisions a school where every child is empowered to reach their highest potential."
  };

  const teachers = [
    { name: "Mrs. Meenakshi Sharma", subject: "Mathematics", qualifications: "M.Sc. Maths, B.Ed.", image: "/images/teacher-1.png" },
    { name: "Mr. Rajesh Verma", subject: "Physics", qualifications: "M.Sc. Physics, B.Ed.", image: "/images/teacher-2.png" },
    { name: "Mrs. Sunita Devi", subject: "English", qualifications: "M.A. English, B.Ed.", image: "/images/teacher-1.png" },
    { name: "Mr. Amit Kumar", subject: "Chemistry", qualifications: "M.Sc. Chemistry, B.Ed.", image: "/images/teacher-2.png" },
    { name: "Mrs. Kavita Singh", subject: "Biology", qualifications: "M.Sc. Botany, B.Ed.", image: "/images/teacher-1.png" },
    { name: "Mr. Sandeep Ahlawat", subject: "Physical Education", qualifications: "M.P.Ed.", image: "/images/teacher-2.png" },
    { name: "Mrs. Ritu Garg", subject: "Hindi", qualifications: "M.A. Hindi, B.Ed.", image: "/images/teacher-2.png" },
    { name: "Mr. Vikas Goyal", subject: "Computer Science", qualifications: "MCA, B.Ed.", image: "/images/teacher-2.png" },
    { name: "Mrs. Pooja Rani", subject: "Social Studies", qualifications: "M.A. History, B.Ed.", image: "/images/teacher-1.png" },
    { name: "Mr. Dinesh Sharma", subject: "Commerce", qualifications: "M.Com, B.Ed.", image: "/images/teacher-2.png" },
  ];

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title="Our Faculty" 
        breadcrumb={[{ label: "About Us" }, { label: "Faculty" }]} 
      />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          
          {/* Principal */}
          <div className="mb-20 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-6">
              <span className="w-8 h-0.5 bg-primary"></span>
              Leadership
            </div>
            <Card className="border-none shadow-xl bg-white overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-1/3 bg-muted shrink-0">
                  <img src={principal.image} alt={principal.name} className="w-full h-full object-cover min-h-[300px] object-top" />
                </div>
                <CardContent className="p-8 md:p-10 flex flex-col justify-center">
                  <h2 className="text-3xl font-serif font-bold text-secondary mb-2">{principal.name}</h2>
                  <p className="text-primary font-semibold mb-1">{principal.role}</p>
                  <p className="text-sm text-muted-foreground mb-6">{principal.qualifications}</p>
                  <p className="text-secondary-foreground/80 leading-relaxed italic border-l-4 border-primary pl-4">
                    "{principal.message}"
                  </p>
                </CardContent>
              </div>
            </Card>
          </div>

          {/* Teachers */}
          <div>
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
                  <span className="w-8 h-0.5 bg-primary"></span>
                  Teaching Staff
                </div>
                <h2 className="text-3xl font-serif font-bold text-secondary">Our Dedicated Educators</h2>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by name or subject..." 
                  className="pl-10 bg-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {filteredTeachers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredTeachers.map((teacher, i) => (
                  <Card key={i} className="border border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden bg-white text-center group">
                    <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 overflow-hidden flex items-center justify-center">
                      {teacher.image === "/images/teacher-1.png" ? (
                        <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="flex items-center justify-center w-full h-full">
                          <span className="text-4xl font-bold text-primary/30 font-serif select-none">
                            {teacher.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                          </span>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-bold text-secondary text-base mb-1">{teacher.name}</h3>
                      <p className="text-primary text-sm font-medium mb-2">{teacher.subject}</p>
                      <p className="text-xs text-muted-foreground">{teacher.qualifications}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-muted-foreground">
                No teachers found matching your search.
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
