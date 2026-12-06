import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { facts } from '@/content/copy';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import { href } from '@/router';
import { GlassButton } from '@/components/Glass';

const ease = [0.22, 1, 0.36, 1] as const;

// The page is built around one picture: the summit at dusk. The photo sits behind the
// headline, scales down and dims as you scroll away, while the name rises letter by letter.
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.65]);
  // a slow drift on scroll, much gentler than before
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const reduce = useReducedMotion();

  const { t } = useLang();
  const words = t.hero.name.split(' ');

  return (
    <header id="top" className="hero" ref={ref}>
      <div className="hero__photo">
        {/* the mask sits on the still wrapper; only the photo inside moves, so no seam appears */}
        <motion.img
          initial={reduce ? false : { scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          style={reduce ? undefined : { y: photoY }}
          src={asset('images/summit-1600.webp')}
          srcSet={`${asset('images/summit-960.webp')} 960w, ${asset('images/summit-1600.webp')} 1600w, ${asset('images/summit-2400.webp')} 2400w`}
          sizes="(max-width: 900px) 100vw, 60vw"
          alt={t.hero.photoAlt}
          fetchPriority="high"
        />
        <motion.div className="hero__dim" style={{ opacity: dim }} />
      </div>

      <motion.div className="hero__content">
        <motion.div
          className="hero__id glass"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}>
          <img src={asset('images/avatar-480.webp')} alt={t.hero.avatarAlt} width={56} height={56} />
          <div>
            <p className="hero__role">{t.hero.role}</p>
            <p className="hero__native" lang="ja">{facts.nameNative}</p>
          </div>
        </motion.div>

        <motion.p
          className="hero__hello"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}>
          {t.hero.greeting}
        </motion.p>
        <h1 className="hero__name">
          {words.map((w, wi) => (
            <motion.span
              className="hero__word"
              key={w + wi}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 + wi * 0.08, ease }}>
              {w}{' '}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease }}>
          {t.hero.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease }}>
          <GlassButton href={href('/work')} variant="primary">
            {t.hero.primary}
          </GlassButton>
          <GlassButton href={href('/story')}>{t.hero.secondary}</GlassButton>
        </motion.div>
      </motion.div>

    </header>
  );
}
