import Hero from '@/sections/Hero';
import Hobbies from '@/sections/Hobbies';
import FeaturedPhotos from '@/sections/FeaturedPhotos';
import Explore from '@/sections/Explore';

// Home, in reading order: the hello (hero + foreword), what I do away from the screen,
// a few favourite photos, then one card per page.
export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <Hobbies />
        <FeaturedPhotos />
        <Explore />
      </main>
    </>
  );
}
