import Hero from '@/sections/Hero';
import Hobbies from '@/sections/Hobbies';
import YearStory from '@/sections/YearStory';
import Lately from '@/sections/Lately';

// Home, in reading order: the hello (hero + foreword), what I do away from the screen,
// the year in photos, then the latest things I wrote.
export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <Hobbies />
        <YearStory />
        <Lately />
      </main>
    </>
  );
}
