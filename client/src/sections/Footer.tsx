import { facts } from '@/content/copy';
import { useLang } from '@/i18n';
import { GlassButton } from '@/components/Glass';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import { href } from '@/router';

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;
  return (
    <footer className="footer">
      <Reveal>
        <figure className="thought">
          <figcaption className="eyebrow">{f.thoughtEyebrow}</figcaption>
          <blockquote>{f.thought}</blockquote>
        </figure>
      </Reveal>
      <Reveal>
        <p className="footer__big doodled">
          {f.big}
          <Doodle kind="peak" />
        </p>
        <div className="footer__actions">
          <GlassButton href={facts.email ? `mailto:${facts.email}` : href('/work')} variant="primary">
            {f.cta}
          </GlassButton>
          <GlassButton href={facts.github} external>
            GitHub
          </GlassButton>
          <GlassButton href={facts.facebook} external>
            Facebook
          </GlassButton>
          <GlassButton href={href('/writing')}>Silence Times</GlassButton>
        </div>
      </Reveal>
      <p className="footer__note">{f.note}</p>
      <p className="footer__quote">{f.quote}</p>
      <p className="footer__meta">
        © {new Date().getFullYear()} {t.hero.name} · {f.meta}
      </p>
    </footer>
  );
}
