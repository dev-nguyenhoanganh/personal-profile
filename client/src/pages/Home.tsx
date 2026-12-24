import Hero from '@/sections/Hero';
import Hobbies from '@/sections/Hobbies';
import FeaturedPhotos from '@/sections/FeaturedPhotos';
import Lately from '@/sections/Lately';
import Explore from '@/sections/Explore';

// Home, in reading order: the hello (hero + foreword), what I do away from the screen,
// a few favourite photos, what I have been up to lately, then one card per page.
export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <Hobbies />
        <FeaturedPhotos />
        <Lately />
        <Explore />
      </main>
    </>
  );
}
