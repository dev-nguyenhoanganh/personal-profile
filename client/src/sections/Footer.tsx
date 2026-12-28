import { useEffect, useRef } from 'react';
import { facts } from '@/content/copy';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import { openMessenger } from '@/messenger';
import Reveal from '@/components/Reveal';

const GRASS = [960, 1600, 2560].map((w) => `${asset(`images/golden-grass-${w}.webp`)} ${w}w`).join(', ');

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;
  const ref = useRef<HTMLElement>(null);
  // the fixed sidebar floats over this photo: flag it, so its glass turns more solid there
  // and the menu stays readable (see [data-over-photo] in global.css)
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => root.toggleAttribute('data-over-photo', e.isIntersecting));
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      root.removeAttribute('data-over-photo');
    };
  }, []);
  return (
    <>
      {/* the invitation belongs to the page itself; the footer below is only a photo, a quote and the small print */}
      <section className="invite" aria-label={f.big}>
        <Reveal className="invite__inner">
          {/* the invitation reads like a message already waiting for a reply; the whole bubble opens Messenger (the app on phones) */}
          <a
            className="invite__chat"
            href={facts.messenger}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => openMessenger(e, facts.messenger)}
          >
            <img className="invite__avatar" src={asset('images/avatar-480.webp')} alt="" width={48} height={48} loading="lazy" />
            <span className="invite__bubble">
              <span className="invite__text">{f.thanks}</span>
              <span className="invite__text">
                {f.big}
                <span className="invite__wink" aria-hidden="true">
                  😉
                </span>
              </span>
              <span className="invite__reply">
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="currentColor" d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.15.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.98-.87c.17-.08.36-.09.53-.04.91.25 1.88.38 2.91.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm6 7.46-2.94 4.66c-.47.74-1.47.93-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66c.47-.74 1.47-.93 2.17-.4l2.34 1.75a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63z" />
                </svg>
                {f.reply}
              </span>
            </span>
          </a>
        </Reveal>
      </section>
      <footer className="footer" ref={ref}>
        {/* phones crop the sides away, so the file has to be wider than the screen */}
        <img
          className="footer__photo"
          src={asset('images/golden-grass-1600.webp')}
          srcSet={GRASS}
          sizes="(max-width: 720px) 200vw, 100vw"
          alt=""
          width={2560}
          height={1706}
          loading="lazy"
          decoding="async"
        />
        <figure className="footer__quote">
          <blockquote>{f.quote}</blockquote>
          <figcaption>— {f.quoteBy}</figcaption>
        </figure>
        <div className="footer__bar">
          <p>
            © {new Date().getFullYear()} {f.credit}
          </p>
          <p>{f.made}</p>
        </div>
      </footer>
    </>
  );
}
