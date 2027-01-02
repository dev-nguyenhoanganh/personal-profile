import Hero from '@/sections/Hero';
import Hobbies from '@/sections/Hobbies';
import FeaturedPhotos from '@/sections/FeaturedPhotos';
import Lately from '@/sections/Lately';
import YearStory from '@/sections/YearStory';

// Home, in reading order: the hello (hero + foreword), what I do away from the screen,
// a few favourite photos, the latest things I wrote, then a thank-you to the year.
export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <Hobbies />
        <FeaturedPhotos />
        <Lately />
        <YearStory />
      </main>
    </>
  );
}
