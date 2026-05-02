import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedCounter";

const stats = [
  { end: 50, suffix: "+", label: "Projects Delivered" },
  { end: 5, suffix: "", label: "Years of Craft" },
  { end: 3, suffix: "", label: "Disciplines — Film, Sound, Music" },
];

export const About = () => {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="container relative">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— Who We Are</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
              We Don't Just Capture Moments.{" "}
              <span className="text-gradient">We Craft Stories.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-6 text-muted-foreground text-lg leading-relaxed pt-4"
          >
            <p>
              Media Works Studio is a full-service production house built on the
              belief that every frame, every wave, every note matters. We blend
              cinematic vision with sonic precision to create content that
              resonates.
            </p>
            <p>
              From intimate podcast booths to ambitious branded films and
              original music compositions, we operate as a single creative
              engine — concept to color grade, recording to mastering.
            </p>
            <p>
              When you work with us, you don't get a vendor. You get a partner
              obsessed with the same thing you are: the final cut.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass-card rounded-2xl p-8 text-center"
            >
              <div className="font-display text-6xl md:text-7xl text-gradient leading-none">
                <AnimatedCounter end={s.end} suffix={s.suffix} />
              </div>
              <div className="mt-4 text-sm uppercase tracking-[0.25em] text-muted-foreground">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
