import Hero from '@/sections/Hero';
import Story from '@/sections/Story';
import Work from '@/sections/Work';
import Career from '@/sections/Career';
import Photography from '@/sections/Photography';
import Outdoors from '@/sections/Outdoors';
import Writing from '@/sections/Writing';

export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <Story />
        <Work />
        <Career />
        <Photography />
        <Outdoors />
        <Writing />
      </main>
    </>
  );
}
