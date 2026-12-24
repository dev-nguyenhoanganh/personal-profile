import { useEffect, useMemo, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import { loadJournal, type Entry } from '@/content/journal';
import { useLang, formatDate } from '@/i18n';
import { href } from '@/router';
import Reveal from '@/components/Reveal';
import { applySeo, articleSeo } from '@/seo';

// Only allow embeds from the hosts the old posts actually used.
DOMPurify.addHook('uponSanitizeElement', (node, data) => {
  if (data.tagName === 'iframe') {
    const src = (node as Element).getAttribute('src') ?? '';
    if (!/^https:\/\/(www\.youtube\.com|www\.blogger\.com)\//.test(src)) node.parentNode?.removeChild(node);
  }
});
const clean = (html: string) =>
  DOMPurify.sanitize(html, { ADD_TAGS: ['iframe'], ADD_ATTR: ['allowfullscreen', 'frameborder'], FORBID_ATTR: ['style'] });

export default function Article({ slug }: { slug: string }) {
  const { t, lang } = useLang();
  const w = t.writing;
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const proseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadJournal().then(setEntries);
  }, []);

  const key = slug.replace(/\.html$/, '');
  const i = entries?.findIndex((e) => e.slug === key) ?? -1;
  const entry = entries && i >= 0 ? entries[i] : null;
  const html = useMemo(() => (entry?.html ? clean(entry.html[lang]) : ''), [entry, lang]);

  // Some old posts link images that no longer exist online; hide them instead of showing a broken icon.
  useEffect(() => {
    proseRef.current?.querySelectorAll('img').forEach((img) => {
      img.loading = 'lazy';
      const hide = () => img.closest('a')?.remove() ?? img.remove();
      if (img.complete && img.naturalWidth === 0) hide();
      else img.addEventListener('error', hide, { once: true });
    });
  }, [html]);

  useEffect(() => {
    if (entry)
      applySeo(
        `/writing/${entry.slug}`,
        articleSeo({ title: entry.title[lang], excerpt: entry.excerpt[lang], date: entry.date, thumb: entry.thumb }),
        lang,
      );
  }, [entry, lang]);

  if (!entries) return <main className="section article"><p className="muted">{w.loading}</p></main>;
  if (!entry)
    return (
      <main className="section article">
        <p className="muted">{w.notFound}</p>
        <a className="back" href={href('/writing')}>← {w.backArchive}</a>
      </main>
    );

  const newer = i > 0 ? entries[i - 1] : null;
  const older = i < entries.length - 1 ? entries[i + 1] : null;

  return (
    <main id="main" className="section article">
      <a className="back" href={href('/writing')}>
        ← {w.backArchive}
      </a>
      <Reveal key={entry.slug} className="article__body text-pane">
        <header className="article__head">
          <p className="eyebrow">
            {w.categories[entry.category]} · {entry.dateLabel ?? formatDate(entry.date, lang)}
            {entry.meta && ` · ${entry.meta}`}
          </p>
          <h1>{entry.title[lang]}</h1>
          {entry.viOnly && lang === 'en' && <p className="muted">{t.outdoors.viOnly}</p>}
        </header>
        {entry.paragraphs ? (
          <div className="prose" lang={entry.viOnly ? 'vi' : lang}>
            {entry.paragraphs[lang].map((p) =>
              p.startsWith('> ') ? <blockquote key={p} className="verse">{p.slice(2)}</blockquote> : <p key={p}>{p}</p>,
            )}
          </div>
        ) : (
          <div className="prose" ref={proseRef} dangerouslySetInnerHTML={{ __html: html }} />
        )}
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
