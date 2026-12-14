import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import { href } from '@/router';
import { GlassButton } from '@/components/Glass';

const ease = [0.22, 1, 0.36, 1] as const;

// The opening, in beats: the photo, then a soft band of light glides across and leaves
// the greeting behind it, then the face and name, then the rest.
const LIGHT_AT = 0.5;
const LIGHT_FOR = 1.4;
const WHO_AT = LIGHT_AT + LIGHT_FOR * 0.7;
const glide = [0.45, 0, 0.25, 1] as const;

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
            initial={reduced ? false : { maskPosition: '100% 0' }}
            animate={{ maskPosition: '0% 0' }}
            transition={reduced ? { duration: 0 } : { duration: LIGHT_FOR, delay: LIGHT_AT, ease: glide }}>
            {t.hero.greeting}
          </motion.p>
          {!reduced && (
            <motion.span
              className="hero__light"
              aria-hidden="true"
              initial={{ left: '-45%', opacity: 0 }}
              animate={{ left: '105%', opacity: [0, 1, 1, 0] }}
              transition={{ duration: LIGHT_FOR, delay: LIGHT_AT, ease: glide, opacity: { duration: LIGHT_FOR, delay: LIGHT_AT, times: [0, 0.2, 0.75, 1] } }}
            />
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
