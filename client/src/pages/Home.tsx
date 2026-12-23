import Hero from '@/sections/Hero';
import Hobbies from '@/sections/Hobbies';
import FeaturedPhotos from '@/sections/FeaturedPhotos';

// Home, in reading order: the hello (hero + foreword), what I do away from the screen,
// then a few favourite photos.
export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <Hobbies />
        <FeaturedPhotos />
      </main>
    </>
  );
}
