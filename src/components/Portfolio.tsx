import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Camera } from "lucide-react";

const portfolioItems = [
  {
    id: 1,
    title: "Reflecting Pool Session",
    category: "campus",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    id: 2,
    title: "Memory Mall Shoot",
    category: "campus",
    gradient: "from-yellow-400 to-amber-500",
  },
  {
    id: 3,
    title: "UCF Arena Celebration",
    category: "stadium",
    gradient: "from-ucf-gold to-amber-600",
  },
  {
    id: 4,
    title: "Library Courtyard",
    category: "campus",
    gradient: "from-orange-400 to-red-400",
  },
  {
    id: 5,
    title: "Pegasus Landing",
    category: "campus",
    gradient: "from-yellow-300 to-ucf-gold",
  },
  {
    id: 6,
    title: "Student Union Steps",
    category: "campus",
    gradient: "from-amber-500 to-yellow-600",
  },
  {
    id: 7,
    title: "Spectrum Stadium",
    category: "stadium",
    gradient: "from-ucf-gold-dark to-amber-700",
  },
  {
    id: 8,
    title: "Arboretum Garden",
    category: "nature",
    gradient: "from-green-400 to-emerald-500",
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "campus", label: "Campus" },
  { id: "stadium", label: "Stadium" },
  { id: "nature", label: "Nature" },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);

  const filteredItems = activeCategory === "all"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Our <span className="text-ucf-gold">Portfolio</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Browse through some of our favorite graduation sessions from UCF.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat.id)}
              className={
                activeCategory === cat.id
                  ? "bg-ucf-gold hover:bg-ucf-gold/90 text-foreground"
                  : ""
              }
            >
              {cat.label}
            </Button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="group cursor-pointer overflow-hidden warm-shadow hover:gold-glow smooth-transition"
              onClick={() => setSelectedItem(item)}
            >
              <div className="aspect-[3/4] relative">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-80`}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                  <Camera className="w-10 h-10 mb-3 opacity-60 group-hover:opacity-100 smooth-transition" />
                  <p className="text-sm font-medium text-center opacity-0 group-hover:opacity-100 smooth-transition">
                    {item.title}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Lightbox dialog */}
        <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
          <DialogContent className="sm:max-w-lg">
            {selectedItem && (
              <div>
                <div
                  className={`aspect-[4/3] rounded-lg bg-gradient-to-br ${selectedItem.gradient} flex items-center justify-center`}
                >
                  <Camera className="w-16 h-16 text-white/60" />
                </div>
                <h3 className="text-xl font-display font-bold mt-4">{selectedItem.title}</h3>
                <p className="text-muted-foreground mt-1 capitalize">{selectedItem.category} shoot</p>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Portfolio;
