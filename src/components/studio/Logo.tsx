interface LogoProps {
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "text-2xl",
  md: "text-3xl md:text-4xl",
  lg: "text-6xl md:text-8xl lg:text-9xl",
};

export const Logo = ({ size = "md" }: LogoProps) => (
  <div className={`font-display tracking-tight leading-none ${sizes[size]}`}>
    <span>media</span>
    <span className="text-gradient mx-1">|||</span>
    <span>orks</span>
    <span className="ml-3 text-muted-foreground font-sans font-light text-[0.5em] tracking-[0.4em] align-middle">
      STUDIO
    </span>
  </div>
);
