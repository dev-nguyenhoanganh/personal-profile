import Hero from '@/sections/Hero';
import Hobbies from '@/sections/Hobbies';
import FeaturedPhotos from '@/sections/FeaturedPhotos';
import Lately from '@/sections/Lately';

// Home, in reading order: the hello (hero + foreword), what I do away from the screen,
// a few favourite photos, then the latest things I wrote.
export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <Hobbies />
        <FeaturedPhotos />
        <Lately />
      </main>
    </>
  );
}
