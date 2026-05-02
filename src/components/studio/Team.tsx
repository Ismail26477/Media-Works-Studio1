import { motion } from "framer-motion";
import { Instagram, Youtube, Linkedin } from "lucide-react";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";
import t4 from "@/assets/team-4.jpg";

const team = [
  { name: "Daniel Reyes", role: "Founder · Director", image: t1 },
  { name: "Sofia Marín", role: "Head of Sound", image: t2 },
  { name: "Aaron Cole", role: "Composer", image: t3 },
  { name: "Lena Park", role: "Cinematographer", image: t4 },
];

export const Team = () => {
  return (
    <section className="relative py-32 bg-gradient-section overflow-hidden">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— The Crew</p>
          <h2 className="font-display text-5xl md:text-7xl leading-none">
            People Behind <span className="text-gradient">The Pixels.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-border/50 hover:border-primary transition-all"
            >
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-2xl md:text-3xl">{p.name}</h3>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mt-1">
                  {p.role}
                </p>

                {/* Hover-reveal socials */}
                <div className="flex gap-2 mt-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {[Instagram, Linkedin, Youtube].map((Icon, idx) => (
                    <a
                      key={idx}
                      href="#"
                      aria-label="Social"
                      className="w-9 h-9 rounded-full bg-card/80 backdrop-blur border border-border hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
                    >
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
