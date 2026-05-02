import { Marquee } from "./Marquee";

const clients = [
  "NORTHWIND", "FIELDLIGHT", "LUMEN&CO", "AURORA FM",
  "BLACKBIRD", "VANTAGE", "SIGNAL+NOISE", "MERIDIAN",
  "HALO STUDIOS", "PHARO", "OBSIDIAN", "NOVA HOUSE",
];

export const ClientLogos = () => {
  return (
    <section className="relative py-20 border-y border-border/40">
      <div className="container mb-10">
        <p className="text-center text-xs uppercase tracking-[0.5em] text-muted-foreground">
          — Trusted by brands & creators worldwide
        </p>
      </div>
      <Marquee direction="right" speed="slow">
        {clients.map((c) => (
          <div
            key={c}
            className="font-display text-3xl md:text-5xl text-muted-foreground/70 hover:text-primary transition-colors px-8 tracking-[0.15em] shrink-0"
          >
            {c}
          </div>
        ))}
      </Marquee>
    </section>
  );
};
