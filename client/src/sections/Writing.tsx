import { featuredTeasers } from '@/content/blog';
import { useLang, formatDate } from '@/i18n';
import { GlassButton, GlassCard } from '@/components/Glass';
import Reveal from '@/components/Reveal';
import { href } from '@/router';

// Silence Times: a few featured posts on the home page, the rest in the archive.
export default function Writing() {
  const { t, lang } = useLang();
  const w = t.writing;
  return (
    <section id="writing" className="section writing" aria-labelledby="writing-title">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">{w.eyebrow}</p>
          <h2 id="writing-title">{w.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{w.lede}</p>
        </Reveal>
      </div>

      <div className="posts">
        {featuredTeasers.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.07}>
            <GlassCard as="a" className="post-card" href={href(`/writing/${p.slug}`)}>
              <p className="post-card__meta">
                {w.categories[p.category]} · {formatDate(p.date, lang)}
              </p>
              <h3>{p[lang]}</h3>
              <span className="post-card__cta">{w.read} →</span>
            </GlassCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="writing__more">
        <GlassButton href={href('/writing')}>{w.all}</GlassButton>
      </Reveal>
    </section>
  );
}
