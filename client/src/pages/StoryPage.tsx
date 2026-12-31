import Story from '@/sections/Story';
import NextChapter from '@/components/NextChapter';

export default function StoryPage() {
  return (
    <>
      <main id="main" className="page">
        <Story />
      </main>
      <NextChapter page="story" />
    </>
  );
}
