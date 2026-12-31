import Outdoors from '@/sections/Outdoors';
import NextChapter from '@/components/NextChapter';

export default function MountainsPage() {
  return (
    <>
      <main id="main" className="page">
        <Outdoors />
      </main>
      <NextChapter page="mountains" />
    </>
  );
}
