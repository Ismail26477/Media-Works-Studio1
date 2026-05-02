import { Marquee } from "./Marquee";
import film1 from "@/assets/work-film-1.jpg";
import film2 from "@/assets/work-film-2.jpg";
import podcast1 from "@/assets/work-podcast-1.jpg";
import podcast2 from "@/assets/work-podcast-2.jpg";
import music1 from "@/assets/work-music-1.jpg";
import music2 from "@/assets/work-music-2.jpg";
import sound1 from "@/assets/work-sound-1.jpg";
import bts1 from "@/assets/bts-1.jpg";

const images = [
  { src: film1, alt: "Film camera setup" },
  { src: podcast1, alt: "Podcast studio" },
  { src: music1, alt: "Mixing console" },
  { src: film2, alt: "Cinematic short film still" },
  { src: sound1, alt: "Sound engineer at work" },
  { src: podcast2, alt: "Vintage microphone" },
  { src: music2, alt: "Composer at piano" },
  { src: bts1, alt: "Behind the scenes" },
];

export const HeroMarquee = () => {
  return (
    <section className="relative py-12 border-y border-border/40 bg-card/30">
      <Marquee speed="slow">
        {images.map((img, i) => (
          <div
            key={i}
            className="relative w-[280px] md:w-[360px] h-[180px] md:h-[220px] rounded-xl overflow-hidden shrink-0 group"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
            <div className="absolute inset-0 ring-1 ring-inset ring-primary/10 rounded-xl" />
          </div>
        ))}
      </Marquee>
    </section>
  );
};
