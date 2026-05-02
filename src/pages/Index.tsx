import { Navbar } from "@/components/studio/Navbar";
import { Hero } from "@/components/studio/Hero";
import { HeroMarquee } from "@/components/studio/HeroMarquee";
import { About } from "@/components/studio/About";
import { ClientLogos } from "@/components/studio/ClientLogos";
import { Services } from "@/components/studio/Services";
import { ParallaxBand } from "@/components/studio/ParallaxBand";
import { Showreel } from "@/components/studio/Showreel";
import { Portfolio } from "@/components/studio/Portfolio";
import { BehindTheScenes } from "@/components/studio/BehindTheScenes";
import { Process } from "@/components/studio/Process";
import { Podcast } from "@/components/studio/Podcast";
import { Pricing } from "@/components/studio/Pricing";
import { Team } from "@/components/studio/Team";
import { Testimonials } from "@/components/studio/Testimonials";
import { SocialFeed } from "@/components/studio/SocialFeed";
import { FAQ } from "@/components/studio/FAQ";
import { Contact } from "@/components/studio/Contact";
import { Footer } from "@/components/studio/Footer";
import { CursorGlow } from "@/components/studio/CursorGlow";
import parallaxCamera from "@/assets/parallax-camera.jpg";
import parallaxWaveform from "@/assets/parallax-waveform.jpg";
import parallaxPiano from "@/assets/parallax-piano.jpg";

const Index = () => {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <Hero />
      <HeroMarquee />
      <About />
      <ClientLogos />
      <ParallaxBand image={parallaxCamera} alt="Cinema lens close-up" caption="Every Frame Considered." />
      <Services />
      <Showreel />
      <Portfolio />
      <BehindTheScenes />
      <ParallaxBand image={parallaxWaveform} alt="Audio waveform" caption="Every Wave Tuned." />
      <Process />
      <Podcast />
      <Pricing />
      <Team />
      <Testimonials />
      <ParallaxBand image={parallaxPiano} alt="Piano keys" caption="Every Note Felt." />
      <SocialFeed />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
