import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import { href } from '@/router';
import { GlassButton } from '@/components/Glass';

const ease = [0.22, 1, 0.36, 1] as const;

// The opening, in beats: the photo, then a spark of current runs across and writes the
// greeting behind it, then the face and name, then the rest.
const SPARK_AT = 0.6;
const SPARK_FOR = 0.7;
const WHO_AT = SPARK_AT + SPARK_FOR + 0.15;

// a jagged line across a 100×10 box, stretched to the greeting's width
const BOLT = 'M0 5 L7 3.2 L12 6.6 L19 3.8 L26 6 L33 2.4 L40 7 L47 4 L54 6.4 L61 2.8 L68 6.8 L75 3.6 L82 6.2 L89 3 L95 6 L100 5';

// The page is built around one picture: the summit at dusk. The photo sits behind the
// headline, scales down and dims as you scroll away, while the name rises letter by letter.
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.65]);

  const { t } = useLang();
  const reduced = useReducedMotion();
  // with reduced motion everything is simply there: no spark, no staging
  const at = (delay: number) => (reduced ? { duration: 0 } : { duration: 0.6, delay, ease });
  const words = t.hero.name.split(' ');

  return (
    <header id="top" className="hero" ref={ref}>
      <div className="hero__photo">
        {/* the mask sits on the still wrapper; only the photo inside moves, so no seam appears */}
        <motion.img
          src={asset('images/summit-1600.webp')}
          srcSet={`${asset('images/summit-960.webp')} 960w, ${asset('images/summit-1600.webp')} 1600w, ${asset('images/summit-2400.webp')} 2400w`}
          sizes="(max-width: 900px) 100vw, 60vw"
          alt={t.hero.photoAlt}
          fetchPriority="high"
        />
        <motion.div className="hero__dim" style={{ opacity: dim }} />
      </div>

      <motion.div className="hero__content">
        <div className="hero__hello-wrap">
          <motion.p
            className="hero__hello"
            initial={reduced ? false : { clipPath: 'inset(-20% 100% -20% 0)' }}
            animate={{ clipPath: 'inset(-20% 0% -20% 0)' }}
            transition={reduced ? { duration: 0 } : { duration: SPARK_FOR, delay: SPARK_AT, ease: [0.5, 0, 0.3, 1] }}>
            {t.hero.greeting}
          </motion.p>
          {!reduced && (
            <motion.svg
              className="hero__spark"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.55, 1, 0] }}
              transition={{ duration: SPARK_FOR + 0.35, delay: SPARK_AT, times: [0, 0.1, 0.35, 0.6, 1] }}>
              <motion.path
                d={BOLT}
                pathLength={1}
                initial={{ pathLength: 0, pathOffset: 0 }}
                animate={{ pathLength: [0, 0.35, 0.2], pathOffset: [0, 0.5, 0.8] }}
                transition={{ duration: SPARK_FOR + 0.15, delay: SPARK_AT, ease: [0.5, 0, 0.3, 1] }}
              />
            </motion.svg>
          )}
        </div>

        <motion.img
          className="hero__avatar"
          src={asset('images/avatar-480.webp')}
          alt={t.hero.avatarAlt}
          width={64}
          height={64}
          initial={reduced ? false : { opacity: 0, scale: 0.85, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={at(WHO_AT)}
        />
        <motion.h1
          className="hero__name"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={at(WHO_AT + 0.08)}>
          {words.map((w, wi) => (
            <span className="hero__word" key={w + wi}>
              {w}{' '}
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="hero__tagline"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={at(WHO_AT + 0.35)}>
          {t.hero.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={at(WHO_AT + 0.5)}>
          <GlassButton href={href('/work')} variant="primary">
            {t.hero.primary}
          </GlassButton>
          <GlassButton href={href('/story')}>{t.hero.secondary}</GlassButton>
        </motion.div>
      </motion.div>

    </header>
  );
}
