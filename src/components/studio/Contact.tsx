import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Youtube, MessageCircle, MapPin, Mail, Phone } from "lucide-react";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(30).optional(),
  service: z.string().min(1, "Select a service"),
  message: z.string().trim().min(1, "Message required").max(1000),
});

const services = ["Film", "Sound", "Podcast", "Music", "Other"];

export const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form) as Record<string, string>;
    const result = schema.safeParse(data);
    if (!result.success) {
      toast({
        title: "Please check the form",
        description: result.error.issues[0].message,
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast({
        title: "Message sent",
        description: "We'll be in touch within 24 hours.",
      });
    }, 800);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/3 left-0 w-px h-1/3 bg-gradient-to-b from-transparent via-primary to-transparent" />
      <div className="absolute bottom-1/4 right-0 w-px h-1/4 bg-gradient-to-b from-transparent via-primary to-transparent" />

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.5em] text-primary mb-6">— Get In Touch</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mb-8">
              Let's Create Something <span className="text-gradient">Cinematic.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-12 max-w-md">
              Tell us about your project. Whether it's a single episode or a
              full campaign, we'll help you shape it.
            </p>

            <div className="space-y-5 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full border border-primary/40 flex items-center justify-center text-primary">
                  <Mail size={16} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
                  <div>hello@mediaworks.studio</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full border border-primary/40 flex items-center justify-center text-primary">
                  <Phone size={16} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
                  <div>+1 (555) 010-2025</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full border border-primary/40 flex items-center justify-center text-primary">
                  <MapPin size={16} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Studio</div>
                  <div>221 Sound Street · Creative District</div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
                { icon: MessageCircle, label: "WhatsApp" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-11 h-11 rounded-full border border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            onSubmit={onSubmit}
            className="glass-card rounded-2xl p-8 md:p-10 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Phone (optional)" name="phone" />
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">
                  Service
                </label>
                <select
                  name="service"
                  required
                  defaultValue=""
                  className="w-full bg-input/60 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="" disabled>Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                maxLength={1000}
                className="w-full bg-input/60 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-full uppercase tracking-widest text-sm hover:bg-primary-glow transition-all hover:shadow-glow disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

const Field = ({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) => (
  <div className="space-y-2">
    <label className="text-xs uppercase tracking-widest text-muted-foreground">
      {label}
    </label>
    <input
      type={type}
      name={name}
      required={required}
      maxLength={255}
      className="w-full bg-input/60 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
    />
  </div>
);
