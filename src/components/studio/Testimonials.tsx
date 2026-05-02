import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "Media Works turned our scrappy idea into a podcast we're genuinely proud of. The audio quality is broadcast-grade — listeners notice immediately.",
    name: "Aisha Patel",
    role: "Host",
    company: "The Founder Tape",
  },
  {
    quote:
      "Their team doesn't just shoot; they direct. The brand film they made for us is the single best piece of content we've ever published.",
    name: "Marcus Lin",
    role: "Head of Marketing",
    company: "Northwind Hospitality",
  },
  {
    quote:
      "The original score gave our documentary an emotional weight I didn't know it was missing. Cinematic, restrained, and absolutely on point.",
    name: "Elena Rossi",
    role: "Director",
    company: "Fieldlight Films",
  },
];

export const Testimonials = () => {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % testimonials.length);
  const prev = () => setI((p) => (p - 1 + testimonials.length) % testimonials.length);
  const t = testimonials[i];

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial opacity-40 pointer-events-none" />
      <div className="container relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— Client Voices</p>
          <h2 className="font-display text-5xl md:text-6xl leading-none">
            Words From Our <span className="text-gradient">Collaborators</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-2xl p-10 md:p-14 text-center"
            >
              <Quote size={42} className="text-primary mx-auto mb-8" />
              <blockquote className="font-display text-2xl md:text-3xl leading-snug mb-10">
                "{t.quote}"
              </blockquote>
              <div className="accent-divider w-24 mx-auto mb-6" />
              <div className="text-foreground font-medium">{t.name}</div>
              <div className="text-sm text-muted-foreground mt-1">
                {t.role} · {t.company}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === i ? "w-8 bg-primary" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
