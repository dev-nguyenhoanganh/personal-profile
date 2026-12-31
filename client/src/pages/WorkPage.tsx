import { useLang } from '@/i18n';
import Reveal from '@/components/Reveal';
import NextChapter from '@/components/NextChapter';
import Career from '@/sections/Career';
import Projects from '@/sections/Projects';

export default function WorkPage() {
  const { t } = useLang();
  const c = t.career;

  return (
    <>
      <main id="main" className="page" aria-labelledby="work-title">
        <div className="section work-intro">
          <div className="section__head text-pane">
            <Reveal>
              <p className="eyebrow">{c.pageEyebrow}</p>
              <h1 id="work-title" className="page__title">
                {c.pageTitle}
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lede">{c.pageLede}</p>
            </Reveal>
          </div>
        </div>
        <Career />
        <Projects />
      </main>
      <NextChapter page="work" />
    </>
  );
}
