import { useEffect, useRef, useState } from "react";

interface ParallaxBandProps {
  image: string;
  alt: string;
  height?: string;
  caption?: string;
}

export const ParallaxBand = ({
  image,
  alt,
  height = "h-[60vh] md:h-[70vh]",
  caption,
}: ParallaxBandProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1..1 progress while in view
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      setOffset(progress * 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={ref}
      className={`relative ${height} w-full overflow-hidden`}
      aria-label={alt}
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 w-full h-[130%] object-cover will-change-transform"
        style={{ transform: `translateY(${offset}px)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/80" />
      {caption && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-display text-4xl md:text-7xl text-center px-6 tracking-wide">
            {caption}
          </p>
        </div>
      )}
    </div>
  );
};
