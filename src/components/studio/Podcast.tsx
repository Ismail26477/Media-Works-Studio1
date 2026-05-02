import { motion } from "framer-motion";
import { Mic, Sliders, Send, Check } from "lucide-react";
import podcast from "@/assets/work-podcast-1.jpg";

const steps = [
  { icon: Mic, title: "Record", desc: "Multi-track studio capture in our acoustically treated booth." },
  { icon: Sliders, title: "Edit", desc: "Surgical cleanup, mixing, mastering, and tone shaping." },
  { icon: Send, title: "Publish", desc: "Distribution-ready files, show notes, and platform delivery." },
];

const includes = [
  "Multi-track recording with broadcast-quality mics",
  "Noise reduction & professional mastering",
  "Episode editing, intro/outro, and transitions",
  "Show notes and chapter markers",
  "Platform-ready exports (Spotify, Apple, YouTube)",
  "Optional video podcast capture",
];

export const Podcast = () => {
  return (
    <section id="podcast" className="relative py-32 bg-gradient-section overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/15 blur-[160px] rounded-full pointer-events-none" />

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl overflow-hidden border border-border shadow-elegant"
          >
            <img
              src={podcast}
              alt="Professional podcast studio"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </motion.div>

          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— Featured Service</p>
            <h2 className="font-display text-5xl md:text-6xl leading-none mb-8">
              Your Voice. <span className="text-gradient">Professionally Produced.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
              We've built a podcast pipeline trusted by founders, journalists,
              and creators. Walk in with an idea — walk out with episodes ready
              for the world.
            </p>

            {/* Process */}
            <div className="grid grid-cols-3 gap-3 mb-12">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="relative text-center"
                  >
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-card border border-primary/40 flex items-center justify-center">
                      <Icon size={20} className="text-primary" strokeWidth={1.5} />
                    </div>
                    <div className="font-display text-2xl">{s.title}</div>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      {s.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <ul className="space-y-3 mb-10">
              {includes.map((it) => (
                <li key={it} className="flex items-start gap-3 text-foreground/85">
                  <Check size={18} className="text-primary mt-0.5 shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-full uppercase tracking-widest text-sm hover:bg-primary-glow transition-all hover:shadow-glow"
            >
              Start Your Podcast Journey
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
