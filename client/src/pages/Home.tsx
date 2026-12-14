import Hero from '@/sections/Hero';
import Explore from '@/sections/Explore';
import FeaturedPhotos from '@/sections/FeaturedPhotos';

export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <FeaturedPhotos />
        <Explore />
      </main>
    </>
  );
}
