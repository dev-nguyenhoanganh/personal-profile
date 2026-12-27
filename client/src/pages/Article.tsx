import { useEffect } from 'react';
import { journal, type Entry } from '@/content/journal';
import { useLang } from '@/i18n';
import { href } from '@/router';
import Reveal from '@/components/Reveal';
import { applySeo, articleSeo, pageSeo } from '@/seo';

// the page each kind of writing belongs to, for the link back
const home = { mountains: 'mountains', reflections: 'story' } as const satisfies Record<Entry['category'], string>;

export default function Article({ slug }: { slug: string }) {
  const { t, lang } = useLang();
  const w = t.writing;
  const i = journal.findIndex((e) => e.slug === slug.replace(/\.html$/, ''));
  const entry = i < 0 ? null : journal[i];

  useEffect(() => {
    if (entry)
      applySeo(
        `/writing/${entry.slug}`,
        articleSeo({ title: entry.title[lang], excerpt: entry.excerpt[lang], date: entry.date }),
        lang,
      );
    // mostly old links to posts that now live only on the Silence Times blog
    else applySeo('/404', pageSeo('/404', lang), lang);
  }, [entry, lang]);

  if (!entry)
    return (
      <main id="main" className="section article">
        <p className="muted">{w.notFound}</p>
        <a className="back" href={href('/writing')}>← {t.nav.writing[0]}</a>
      </main>
    );

  const newer = i > 0 ? journal[i - 1] : null;
  const older = i < journal.length - 1 ? journal[i + 1] : null;
  const from = home[entry.category];

  return (
    <main id="main" className="section article">
      <a className="back" href={href(`/${from}`)}>
        ← {t.nav[from][0]}
      </a>
      <Reveal key={entry.slug} className="article__body text-pane">
        <header className="article__head">
          <p className="eyebrow">
            {w.categories[entry.category]} · {entry.dateLabel}
            {entry.meta && ` · ${entry.meta}`}
          </p>
          <h1>{entry.title[lang]}</h1>
          {entry.viOnly && lang === 'en' && <p className="muted">{t.outdoors.viOnly}</p>}
        </header>
        <div className="prose" lang={entry.viOnly ? 'vi' : lang}>
          {entry.paragraphs[lang].map((p) =>
            p.startsWith('> ') ? <blockquote key={p} className="verse">{p.slice(2)}</blockquote> : <p key={p}>{p}</p>,
          )}
        </div>
      </Reveal>

      <nav className="article__pager text-pane" aria-label="Posts">
        {newer ? (
          <a href={href(`/writing/${newer.slug}`)}>
            <small>← {w.prev}</small>
            {newer.title[lang]}
          </a>
        ) : (
          <span />
        )}
        {older && (
          <a href={href(`/writing/${older.slug}`)} className="article__older">
            <small>{w.next} →</small>
            {older.title[lang]}
          </a>
        )}
      </nav>
    </main>
  );
}
