import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const images = [
    { id: 1, src: "/images/hero-school.png", category: "events", alt: "Annual Function Stage" },
    { id: 2, src: "/images/facility-sports.jpg", category: "sports", alt: "Sports Day Relay Race" },
    { id: 3, src: "/images/hero-entrance.jpg", category: "events", alt: "School Entrance" },
    { id: 4, src: "/images/facility-science.jpg", category: "academic", alt: "Science Exhibition" },
    { id: 5, src: "/images/facility-classroom.jpg", category: "academic", alt: "Classroom Group Activity" },
    { id: 7, src: "/images/facility-library.jpg", category: "campus", alt: "School Library" },
  ];

  const filteredImages = activeTab === "all" ? images : images.filter(img => img.category === activeTab);

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title="Photo Gallery" 
        breadcrumb={[{ label: "Campus" }, { label: "Gallery" }]} 
      />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          
          <div className="flex flex-col items-center mb-12">
            <Tabs defaultValue="all" className="w-full max-w-2xl mx-auto" onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="events">Events</TabsTrigger>
                <TabsTrigger value="academic">Academic</TabsTrigger>
                <TabsTrigger value="sports">Sports</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filteredImages.map((img) => (
              <div 
                key={img.id} 
                className="break-inside-avoid relative group overflow-hidden rounded-xl cursor-pointer shadow-sm border border-border"
                onClick={() => setSelectedImage(img.src)}
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-secondary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium text-sm px-4 text-center">{img.alt}</span>
                </div>
              </div>
            ))}
          </div>

          <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
            <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none">
              <DialogTitle className="sr-only">View Image</DialogTitle>
              {selectedImage && (
                <div className="relative rounded-lg overflow-hidden flex items-center justify-center">
                  <img src={selectedImage} alt="Enlarged view" className="w-full h-auto max-h-[85vh] object-contain bg-black/50 rounded-lg" />
                </div>
              )}
            </DialogContent>
          </Dialog>

        </div>
      </section>
    </div>
  );
}
