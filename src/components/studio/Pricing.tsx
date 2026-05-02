import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Starter",
    tagline: "For solo creators & first podcasts",
    price: "$1,490",
    unit: "/ project",
    features: [
      "Up to 1 hour of recording",
      "Single-camera video option",
      "Standard editing & mastering",
      "Distribution-ready exports",
      "5-day turnaround",
    ],
  },
  {
    name: "Studio",
    tagline: "For growing brands & series",
    price: "$3,990",
    unit: "/ project",
    featured: true,
    features: [
      "Up to 3 hours of recording",
      "Multi-cam video production",
      "Advanced sound design & color",
      "Original short-form cutdowns",
      "Show notes & chapter markers",
      "3-day turnaround",
    ],
  },
  {
    name: "Cinematic",
    tagline: "For premium films & flagship shows",
    price: "Custom",
    unit: "tailored",
    features: [
      "Unlimited recording days",
      "Full crew & gear package",
      "Original score composition",
      "Director-led pre-production",
      "Premium delivery suite",
      "Priority project management",
    ],
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/15 blur-[160px] rounded-full pointer-events-none" />

      <div className="container relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— Packages</p>
          <h2 className="font-display text-5xl md:text-7xl leading-none">
            Transparent. <span className="text-gradient">Tailored.</span>
          </h2>
          <p className="text-muted-foreground mt-6">
            Pick a starting point — we'll shape it around your project.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={cn(
                "relative rounded-2xl p-8 flex flex-col",
                t.featured
                  ? "bg-gradient-to-b from-primary/20 via-card to-card border-2 border-primary shadow-glow animate-pulse-glow"
                  : "glass-card"
              )}
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-[10px] uppercase tracking-[0.3em] flex items-center gap-1.5">
                  <Sparkles size={12} /> Most Popular
                </div>
              )}

              <h3 className="font-display text-3xl">{t.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{t.tagline}</p>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="font-display text-5xl md:text-6xl text-gradient leading-none">
                  {t.price}
                </span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {t.unit}
                </span>
              </div>

              <div className="accent-divider my-8" />

              <ul className="space-y-3 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-foreground/85">
                    <Check size={16} className="text-primary mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  "mt-10 w-full text-center px-6 py-3.5 rounded-full uppercase tracking-widest text-xs transition-all",
                  t.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary-glow hover:shadow-glow"
                    : "border border-border hover:border-primary hover:text-primary"
                )}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
