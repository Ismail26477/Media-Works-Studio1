import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import showreel from "@/assets/showreel.jpg";

export const Showreel = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="relative py-32 overflow-hidden">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-border shadow-elegant grain"
          >
            <img
              src={showreel}
              alt="2025 Showreel"
              loading="lazy"
              className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-[2s]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/60" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <p className="text-xs uppercase tracking-[0.5em] text-primary mb-4">— Reel 2025</p>
              <h2 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none mb-8 max-w-3xl">
                Watch Our <span className="text-gradient">2025 Showreel</span>
              </h2>
              <button
                onClick={() => setOpen(true)}
                className="group relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-primary/90 backdrop-blur flex items-center justify-center animate-pulse-glow hover:bg-primary-glow transition-colors"
                aria-label="Play showreel"
              >
                <span className="absolute inset-0 rounded-full border border-primary/40 scale-110 group-hover:scale-125 transition-transform duration-700" />
                <span className="absolute inset-0 rounded-full border border-primary/30 scale-125 group-hover:scale-150 transition-transform duration-1000" />
                <Play size={36} fill="currentColor" className="text-primary-foreground ml-2" />
              </button>
              <p className="mt-8 text-sm uppercase tracking-[0.4em] text-muted-foreground">
                3:42 · Best with sound on
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setOpen(false)}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden bg-black border border-border shadow-elegant"
            >
              <div className="w-full h-full flex items-center justify-center text-center p-8">
                <div>
                  <Play size={56} className="text-primary mx-auto mb-4" fill="currentColor" />
                  <p className="font-display text-3xl">Showreel placeholder</p>
                  <p className="text-muted-foreground mt-2 text-sm">Embed your Vimeo / YouTube video here.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
