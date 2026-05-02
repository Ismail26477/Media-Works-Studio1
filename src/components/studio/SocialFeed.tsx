import { motion } from "framer-motion";
import { Heart, MessageCircle, Play, Instagram, Youtube } from "lucide-react";
import film1 from "@/assets/work-film-1.jpg";
import film2 from "@/assets/work-film-2.jpg";
import podcast1 from "@/assets/work-podcast-1.jpg";
import podcast2 from "@/assets/work-podcast-2.jpg";
import music1 from "@/assets/work-music-1.jpg";
import music2 from "@/assets/work-music-2.jpg";
import bts2 from "@/assets/bts-2.jpg";
import bts5 from "@/assets/bts-5.jpg";

const posts = [
  { src: film1, type: "video" as const, likes: "2.4K", comments: 84, caption: "BTS from this week's brand film." },
  { src: podcast1, type: "image" as const, likes: "1.8K", comments: 52, caption: "New episode dropped 🎙" },
  { src: music1, type: "image" as const, likes: "3.1K", comments: 121, caption: "Mixing the new EP." },
  { src: film2, type: "video" as const, likes: "5.7K", comments: 203, caption: "Short film teaser." },
  { src: podcast2, type: "image" as const, likes: "1.2K", comments: 38, caption: "Mic check, 1, 2..." },
  { src: bts2, type: "image" as const, likes: "942", comments: 26, caption: "Studio mood today." },
  { src: music2, type: "video" as const, likes: "4.3K", comments: 168, caption: "Composer's hour." },
  { src: bts5, type: "image" as const, likes: "1.6K", comments: 47, caption: "Calling action." },
];

export const SocialFeed = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— Latest Drops</p>
            <h2 className="font-display text-5xl md:text-7xl leading-none">
              Follow The <span className="text-gradient">Studio.</span>
            </h2>
            <p className="text-muted-foreground mt-6 max-w-md">
              Fresh work, behind-the-scenes, and full episodes — straight from
              our feeds.
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-xs uppercase tracking-widest"
            >
              <Instagram size={16} /> @mediaworks
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-xs uppercase tracking-widest"
            >
              <Youtube size={16} /> Subscribe
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {posts.map((p, i) => (
            <motion.a
              href="#"
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              className="group relative aspect-square rounded-xl overflow-hidden border border-border/40 hover:border-primary transition-colors"
            >
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Type indicator */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/70 backdrop-blur flex items-center justify-center text-foreground">
                {p.type === "video" ? (
                  <Play size={12} fill="currentColor" />
                ) : (
                  <Instagram size={12} />
                )}
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                <div className="flex gap-5 text-foreground mb-3">
                  <span className="flex items-center gap-1.5 text-sm font-medium">
                    <Heart size={16} fill="currentColor" className="text-primary" /> {p.likes}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-medium">
                    <MessageCircle size={16} /> {p.comments}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">{p.caption}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
