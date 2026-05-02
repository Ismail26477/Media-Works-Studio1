import { motion } from "framer-motion";
import bts3 from "@/assets/bts-3.jpg";
import bts1 from "@/assets/bts-1.jpg";
import bts5 from "@/assets/bts-5.jpg";
import bts4 from "@/assets/bts-4.jpg";
import showreel from "@/assets/showreel.jpg";

const steps = [
  {
    n: "01",
    title: "Discovery",
    image: bts3,
    desc: "We listen. Goals, audience, references, deadlines — we map the project from the inside out.",
  },
  {
    n: "02",
    title: "Pre-Production",
    image: bts1,
    desc: "Treatments, scripts, shot lists, location scouting, casting, sound design briefs — pre-flight checks complete.",
  },
  {
    n: "03",
    title: "Shoot & Record",
    image: bts5,
    desc: "Cinema cameras, broadcast mics, full crew. Calm sets, sharp execution, no wasted takes.",
  },
  {
    n: "04",
    title: "Edit & Mix",
    image: bts4,
    desc: "Picture lock, color grade, sound mix, original score. Every layer obsessed over until it sings.",
  },
  {
    n: "05",
    title: "Deliver",
    image: showreel,
    desc: "Mastered files in every format you need — plus cutdowns, captions, and rollout assets.",
  },
];

export const Process = () => {
  return (
    <section className="relative py-32 bg-gradient-section overflow-hidden">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— How We Work</p>
          <h2 className="font-display text-5xl md:text-7xl leading-none">
            Idea To <span className="text-gradient">Final Cut.</span>
          </h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent md:-translate-x-1/2" />

          <div className="space-y-16 md:space-y-24">
            {steps.map((s, i) => {
              const right = i % 2 === 1;
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative grid md:grid-cols-2 gap-8 items-center ${
                    right ? "md:[direction:rtl]" : ""
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 ring-8 ring-background animate-pulse-glow z-10" />

                  {/* Image */}
                  <div className={`pl-16 md:pl-0 ${right ? "md:pr-12 md:[direction:ltr]" : "md:pr-12"}`}>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border/50 group">
                      <img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                    </div>
                  </div>

                  {/* Text */}
                  <div className={`pl-16 md:pl-0 ${right ? "md:pl-12 md:[direction:ltr]" : "md:pl-12"}`}>
                    <div className="font-display text-7xl md:text-8xl text-primary/30 leading-none mb-3">
                      {s.n}
                    </div>
                    <h3 className="font-display text-3xl md:text-4xl mb-4">{s.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
