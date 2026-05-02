import { Instagram, Youtube, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Portfolio" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => (
  <footer className="relative border-t border-border/60 py-16 bg-card/50">
    <div className="container">
      <div className="grid md:grid-cols-3 gap-10 items-start">
        <div>
          <Logo size="sm" />
          <p className="mt-4 text-sm text-muted-foreground tracking-[0.3em] uppercase">
            Film | Sound | Music
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-3 md:justify-end">
          {[Instagram, Youtube, MessageCircle].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="Social link"
              className="w-10 h-10 rounded-full border border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      <div className="accent-divider mt-12 mb-6" />
      <p className="text-center text-xs text-muted-foreground tracking-widest">
        © 2025 Media Works Studio. All rights reserved.
      </p>
    </div>
  </footer>
);
