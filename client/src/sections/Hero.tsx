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
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.65]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);

  const { t } = useLang();
  const words = t.hero.name.split(' ');

  return (
    <header id="top" className="hero" ref={ref}>
      <div className="hero__photo">
        {/* the mask sits on the still wrapper; only the photo inside moves, so no seam appears */}
        <motion.img
          style={reduce ? undefined : { scale, y: photoY }}
          src={asset('images/summit-1600.webp')}
          srcSet={`${asset('images/summit-960.webp')} 960w, ${asset('images/summit-1600.webp')} 1600w, ${asset('images/summit-2400.webp')} 2400w`}
          sizes="(max-width: 900px) 100vw, 60vw"
          alt={t.hero.photoAlt}
          fetchPriority="high"
        />
        <motion.div className="hero__dim" style={{ opacity: dim }} />
      </div>

      <motion.div className="hero__content" style={reduce ? undefined : { y: textY }}>
        <motion.div
          className="hero__id glass"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}>
          <img src={asset('images/avatar-480.webp')} alt={t.hero.avatarAlt} width={56} height={56} />
          <div>
            <p className="hero__role">{t.hero.role}</p>
            <p className="hero__native" lang="ja">{facts.nameNative}</p>
          </div>
        </motion.div>

        <motion.p
          className="hero__hello"
          initial={{ opacity: 0, rotate: -6, y: 10 }}
          animate={{ opacity: 1, rotate: -3, y: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 10, delay: 0.3 }}>
          {t.hero.greeting}
        </motion.p>
        <h1 className="hero__name" aria-label={t.hero.name}>
          {words.map((w, wi) => (
            <span className="hero__word" key={w + wi} aria-hidden="true">
              {[...w].map((ch, ci) => (
                <motion.span
                  key={ci}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, delay: 0.35 + wi * 0.12 + ci * 0.03, ease }}>
                  {ch}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}>
          {t.hero.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease }}>
          <GlassButton href={href('/work')} variant="primary">
            {t.hero.primary}
          </GlassButton>
          <GlassButton href={href('/story')}>{t.hero.secondary}</GlassButton>
        </motion.div>
      </motion.div>

      <motion.a
        href="#explore"
        className="hero__scroll"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}>
        <span />
      </motion.a>
    </header>
  );
}
