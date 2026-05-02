import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import film1 from "@/assets/work-film-1.jpg";
import film2 from "@/assets/work-film-2.jpg";
import podcast1 from "@/assets/work-podcast-1.jpg";
import podcast2 from "@/assets/work-podcast-2.jpg";
import music1 from "@/assets/work-music-1.jpg";
import music2 from "@/assets/work-music-2.jpg";
import sound1 from "@/assets/work-sound-1.jpg";

type Category = "All" | "Film" | "Sound" | "Podcast" | "Music";

interface Project {
  title: string;
  category: Exclude<Category, "All">;
  image: string;
  description: string;
  className?: string;
}

const projects: Project[] = [
  { title: "Echoes of Midnight", category: "Film", image: film1, description: "A cinematic short film exploring solitude, shot on Arri Alexa with original orchestral score.", className: "md:row-span-2" },
  { title: "The Founder Series", category: "Podcast", image: podcast1, description: "Multi-episode podcast for a tech VC firm — full production, mastering, and distribution-ready delivery." },
  { title: "Neon Pulse EP", category: "Music", image: music1, description: "Original five-track EP composed and produced in-house for a streaming brand campaign." },
  { title: "Voices Unfiltered", category: "Podcast", image: podcast2, description: "Long-form interview podcast — pristine vocal capture and dynamic post-production." },
  { title: "Brand Anthem", category: "Sound", image: sound1, description: "Sonic identity package: logo sting, ambient bed, and full audio brand guidelines.", className: "md:row-span-2" },
  { title: "After Hours", category: "Film", image: film2, description: "Atmospheric brand film for a luxury hospitality client — moody, slow, and unforgettable." },
  { title: "Score for the Silent", category: "Music", image: music2, description: "Original piano-led score commissioned for an independent documentary feature." },
];

const filters: Category[] = ["All", "Film", "Sound", "Podcast", "Music"];

export const Portfolio = () => {
  const [active, setActive] = useState<Category>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="relative py-32 overflow-hidden">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— Selected Work</p>
          <h2 className="font-display text-5xl md:text-7xl leading-none">
            Stories We've <span className="text-gradient">Brought to Life</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-6 py-2 rounded-full text-xs uppercase tracking-[0.25em] transition-all ${
                active === f
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "border border-border text-muted-foreground hover:text-foreground hover:border-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-3 auto-rows-[280px] gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.button
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelected(p)}
                className={`relative group overflow-hidden rounded-2xl border border-border/50 hover:border-primary transition-all ${p.className ?? ""}`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-left">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-primary mb-2">
                    {p.category}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl">{p.title}</h3>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play size={16} className="text-primary-foreground ml-0.5" fill="currentColor" />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-card rounded-2xl overflow-hidden border border-border shadow-elegant"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <X size={18} />
              </button>
              <div className="aspect-video relative bg-black">
                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center animate-pulse-glow">
                    <Play size={28} className="text-primary-foreground ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>
              <div className="p-8">
                <span className="text-[10px] uppercase tracking-[0.3em] text-primary">
                  {selected.category}
                </span>
                <h3 className="font-display text-4xl mt-2 mb-4">{selected.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{selected.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
