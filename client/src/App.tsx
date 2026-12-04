import { MotionConfig } from 'motion/react';
import ShaderBackground from '@/components/ShaderBackground';
import { GlassFilterDefs } from '@/components/Glass';
import Nav from '@/components/Nav';
import Hero from '@/sections/Hero';
import Work from '@/sections/Work';
import Career from '@/sections/Career';
import Photography from '@/sections/Photography';
import Outdoors from '@/sections/Outdoors';
import Footer from '@/sections/Footer';
import useSmoothScroll from '@/hooks/useSmoothScroll';

export default function App() {
  useSmoothScroll();
  return (
    <MotionConfig reducedMotion="user">
      <ShaderBackground />
      <GlassFilterDefs />
      <a className="skip" href="#work">
        Skip to content
      </a>
      <Nav />
      <Hero />
      <main>
        <Work />
        <Career />
        <Photography />
        <Outdoors />
      </main>
      <Footer />
    </MotionConfig>
  );
}
