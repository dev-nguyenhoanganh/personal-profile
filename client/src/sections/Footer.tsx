import { facts } from '@/content/copy';
import { useLang } from '@/i18n';
import { GlassButton } from '@/components/Glass';
import Reveal from '@/components/Reveal';
import SakuraTree from '@/components/SakuraTree';

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;
  return (
    <>
      {/* the invitation belongs to the page itself; the footer below is only the tree and the small print */}
      <section className="invite" aria-label={f.big}>
        <Reveal className="invite__inner">
          <p className="invite__text">{f.big}</p>
          <GlassButton href={facts.facebook} external variant="primary">
            Facebook
          </GlassButton>
        </Reveal>
      </section>
      <footer className="footer">
        <SakuraTree />
        <div className="footer__body">
          <p className="footer__quote">{f.quote}</p>
          <p className="footer__meta">
            © {new Date().getFullYear()} {t.hero.name} · {f.meta}
          </p>
        </div>
      </footer>
    </>
  );
}
