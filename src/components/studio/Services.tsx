import { motion } from "framer-motion";
import { Film, Mic, Music } from "lucide-react";

const services = [
  {
    icon: Film,
    title: "Film Production",
    description:
      "Commercial videos, branded content, short films, documentaries, and corporate reels — shot, directed, and edited with cinematic intent.",
    items: ["Commercials", "Short Films", "Brand Documentaries", "Corporate Reels"],
  },
  {
    icon: Mic,
    title: "Sound Design & Audio",
    description:
      "Podcast production, voiceover recording, mixing, mastering, audio branding, and ADR — every detail engineered for clarity and impact.",
    items: ["Podcast Production", "Voiceover", "Mixing & Mastering", "Audio Branding"],
  },
  {
    icon: Music,
    title: "Music & Composition",
    description:
      "Original scores, jingles, background music, and full music production — bespoke compositions that elevate every story we touch.",
    items: ["Original Scores", "Jingles", "Background Music", "Music Production"],
  },
];

export const Services = () => {
  return (
    <section id="services" className="relative py-32 bg-gradient-section">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— What We Do</p>
          <h2 className="font-display text-5xl md:text-7xl leading-none">
            Three Crafts. <span className="text-gradient">One Vision.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="glass-card rounded-2xl p-8 group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center mb-8 group-hover:shadow-glow transition-all">
                  <Icon size={26} className="text-primary-foreground" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-3xl mb-4">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{s.description}</p>
                <ul className="space-y-2 pt-6 border-t border-border/50">
                  {s.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-center gap-3 text-sm text-foreground/80"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
