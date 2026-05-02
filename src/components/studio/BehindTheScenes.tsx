import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import bts1 from "@/assets/bts-1.jpg";
import bts2 from "@/assets/bts-2.jpg";
import bts3 from "@/assets/bts-3.jpg";
import bts4 from "@/assets/bts-4.jpg";
import bts5 from "@/assets/bts-5.jpg";

const shots = [
  { src: bts1, label: "On Set", caption: "Live multi-cam capture" },
  { src: bts2, label: "Studio", caption: "Broadcast-grade microphones" },
  { src: bts3, label: "Direction", caption: "Monitor village" },
  { src: bts4, label: "Mix", caption: "Color & sound suite" },
  { src: bts5, label: "Cinematography", caption: "Cinema camera build" },
];

export const BehindTheScenes = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    const amount = track.clientWidth * 0.8;
    track.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— Inside The Studio</p>
            <h2 className="font-display text-5xl md:text-7xl leading-none">
              Where The <span className="text-gradient">Magic Happens.</span>
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="w-12 h-12 rounded-full border border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="w-12 h-12 rounded-full border border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-none px-6 md:px-[max(1.5rem,calc((100vw-1400px)/2))]"
        style={{ scrollbarWidth: "none" }}
      >
        {shots.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative shrink-0 snap-center w-[80vw] sm:w-[480px] aspect-[4/3] rounded-2xl overflow-hidden border border-border/50 hover:border-primary transition-colors group"
          >
            <img
              src={s.src}
              alt={s.label}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary">{s.label}</span>
              <h3 className="font-display text-2xl mt-1">{s.caption}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
