import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Explore from '@/sections/Explore';

export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <About />
        <Explore />
      </main>
    </>
  );
}
