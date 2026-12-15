import { facts } from '@/content/copy';
import { useLang } from '@/i18n';
import { GlassButton } from '@/components/Glass';
import Reveal from '@/components/Reveal';
import SakuraTree from '@/components/SakuraTree';
import { href } from '@/router';

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;
  return (
    <footer className="footer">
      <SakuraTree />
      <div className="footer__body">
      <Reveal>
        <p className="footer__big">{f.big}</p>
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
      <p className="footer__quote">{f.quote}</p>
      <p className="footer__meta">
        © {new Date().getFullYear()} {t.hero.name} · {f.meta}
      </p>
      </div>
    </footer>
  );
}
