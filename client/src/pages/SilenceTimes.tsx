import { useLang } from '@/i18n';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import NextChapter from '@/components/NextChapter';
import { GlassButton } from '@/components/Glass';
import { facts } from '@/content/copy';

// A small corner that leads to the old blog. The posts themselves stay over there; the notes and
// essays that belong to this site still open at /writing/<slug> (see Article.tsx).
export default function SilenceTimes() {
  const { t } = useLang();
  const w = t.writing;
  return (
    <>
      <main id="main" className="section corner">
        <Reveal className="corner__pane text-pane">
          <header>
            <p className="eyebrow">{w.eyebrow}</p>
            <h1 className="corner__title doodled">
              {w.title}
              <Doodle kind="leaf" />
            </h1>
            <p className="corner__tagline">{w.tagline}</p>
          </header>
          <div className="corner__text">
            {w.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="corner__visit">
            <GlassButton href={facts.silenceTimes} external>
              {`${w.visit} →`}
            </GlassButton>
            <small>{new URL(facts.silenceTimes).host}</small>
          </div>
        </Reveal>
      </main>
      <NextChapter page="writing" />
    </>
  );
}
