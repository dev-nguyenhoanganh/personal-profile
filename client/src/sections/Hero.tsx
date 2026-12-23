import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import SeasonFall from '@/components/SeasonFall';
import About from '@/sections/About';
import { registerSmokeHero } from '@/smokeHero';

const ease = [0.22, 1, 0.36, 1] as const;
const glide = [0.45, 0, 0.25, 1] as const;

// The opening, in beats: the photo, then a soft band of light glides across and leaves the
// greeting behind it, then the face, then a line that keeps me going. Everything else is left
// out on purpose. The photo stays pinned while the rest of the hello (About) scrolls over it.
const LIGHT_AT = 0.5;
const LIGHT_FOR = 1.4;
const FACE_AT = LIGHT_AT + LIGHT_FOR * 0.7;

// phones (portrait screens) keep the summit portrait; wide screens get the red Tateyama ridge,
// a landscape that fills the whole screen
const SRC = 'images/summit-1600.webp';
const SRCSET = ['960', '1600', '2400'].map((w) => `${asset(`images/summit-${w}.webp`)} ${w}w`).join(', ');
const WIDE = '(min-aspect-ratio: 4/5)';
const WIDE_SRCSET = ['640', '1600', '2560'].map((w) => `${asset(`images/album/red-ridge-${w}.webp`)} ${w}w`).join(', ');

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: screen, offset: ['start start', 'end start'] });
  // the photo darkens a little once you scroll on to read
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.35]);

  // the smoke background starts below the hero, so it needs to know where the hero ends
  useEffect(() => registerSmokeHero(ref.current!), []);

  const { t } = useLang();
  const reduced = useReducedMotion();
  // with reduced motion everything is simply there: no light, no staging
  const at = (delay: number) => (reduced ? { duration: 0 } : { duration: 0.8, delay, ease });

  return (
    <div id="top" className="hero intro" ref={ref}>
      <div className="intro__bg" aria-hidden="true">
        <div className="intro__pin">
          <picture>
            <source media={WIDE} srcSet={WIDE_SRCSET} sizes="100vw" />
            <img className="intro__img" src={asset(SRC)} srcSet={SRCSET} sizes="100vw" alt="" fetchPriority="high" />
          </picture>
          <div className="intro__veil" />
          <motion.div className="intro__dim" style={{ opacity: dim }} />
          <SeasonFall on="photo" />
        </div>
      </div>

      <header className="intro__screen" ref={screen}>
        <div className="intro__lead">
          <motion.img
            className="intro__avatar"
            src={asset('images/avatar-480.webp')}
            alt={t.hero.avatarAlt}
            width={168}
            height={168}
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={at(FACE_AT)}
          />
          <div className="intro__hello">
            <motion.h1
              className="intro__title"
              initial={reduced ? false : { maskPosition: '100% 0' }}
              animate={{ maskPosition: '0% 0' }}
              transition={reduced ? { duration: 0 } : { duration: LIGHT_FOR, delay: LIGHT_AT, ease: glide }}>
              {t.hero.greeting}
            </motion.h1>
            {!reduced && (
              <motion.span
                className="intro__light"
                aria-hidden="true"
                initial={{ left: '-45%', opacity: 0 }}
                animate={{ left: '105%', opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: LIGHT_FOR,
                  delay: LIGHT_AT,
                  ease: glide,
                  opacity: { duration: LIGHT_FOR, delay: LIGHT_AT, times: [0, 0.2, 0.75, 1] },
                }}
              />
            )}
          </div>
        </div>

        <motion.figure
          className="intro__caption"
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={at(FACE_AT + 0.4)}>
          <blockquote>{t.hero.quote}</blockquote>
          <figcaption>— {t.hero.quoteBy}</figcaption>
        </motion.figure>
      </header>

      <About />
    </div>
  );
}
