import { useReducedMotion } from 'motion/react';
import { useLang } from '@/i18n';
import { href } from '@/router';
import { readingOrder, type Chapter } from '@/content/copy';
import { GlassButton } from '@/components/Glass';
import Reveal from '@/components/Reveal';

// The end of a page: one line to take away, then the way to the next page in the reading order.
// The last page leads back home. The words live under `ending` in copy.ts.
export default function NextChapter({ page }: { page: Chapter }) {
  const { t } = useLang();
  const still = useReducedMotion();
  const { quote, source, lead } = t.ending.pages[page];
  const next = readingOrder[readingOrder.indexOf(page) + 1] as Chapter | undefined;

  return (
    <section className="next" aria-labelledby="next-title">
      <Reveal className="next__pane text-pane" {...(still && { initial: false })}>
        <figure className="next__quote">
          <blockquote>{quote}</blockquote>
          <figcaption>— {source}</figcaption>
        </figure>
        <div className="next__way">
          <h2 id="next-title">{next ? t.ending.next : t.ending.restart}</h2>
          <p>{lead}</p>
          <GlassButton href={href(next ? `/${next}` : '/')}>{`${next ? t.nav[next][0] : t.notFound.home} →`}</GlassButton>
        </div>
      </Reveal>
    </section>
  );
}
