import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What's the typical turnaround time?",
    a: "Most podcast episodes ship in 3–5 days. Branded films and music projects vary by scope — we'll always give you a clear timeline before we start, and we hit our deadlines.",
  },
  {
    q: "What's included in a podcast package?",
    a: "Multi-track recording, surgical cleanup, mixing, mastering, episode editing, intro/outro stitching, show notes, chapter markers, and distribution-ready files for Spotify, Apple, and YouTube.",
  },
  {
    q: "Do you travel for shoots?",
    a: "Yes. We regularly shoot on location — from studios and offices to outdoor sets. Travel and logistics are quoted per project and we handle all the gear.",
  },
  {
    q: "Can I bring my own footage or audio for editing?",
    a: "Absolutely. We offer post-only packages for clients who want our color, sound, or scoring craft applied to footage they've already captured.",
  },
  {
    q: "Do you write original music?",
    a: "We do — every score is composed and produced in-house. We handle full licensing, stems, alternate cuts, and sync rights so you own what you commission.",
  },
  {
    q: "How do payments work?",
    a: "We typically work on a 50% deposit to lock the dates, with the balance due on delivery. For larger projects, we'll structure milestones together.",
  },
  {
    q: "Can you handle a full series, not just one episode?",
    a: "Yes — we love long-form. We've built recurring pipelines for podcasts and branded series, with locked-in slots, consistent quality, and predictable pricing.",
  },
  {
    q: "What if I don't know what I need yet?",
    a: "Start with a free 20-minute discovery call. We'll listen first, sketch the right approach, and only quote what genuinely serves the project.",
  },
];

export const FAQ = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— FAQ</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
              Questions, <span className="text-gradient">Answered.</span>
            </h2>
            <p className="text-muted-foreground mt-8 max-w-md leading-relaxed">
              Still curious? Reach out — we're a real team and we love talking
              shop.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center px-6 py-3 border border-primary text-primary rounded-full uppercase tracking-widest text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Ask Us Anything
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border border-border/60 rounded-xl px-5 bg-card/40 hover:border-primary/60 transition-colors data-[state=open]:border-primary/80 data-[state=open]:bg-card"
                >
                  <AccordionTrigger className="text-left font-display text-xl py-5 hover:no-underline tracking-wide">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
