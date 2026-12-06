import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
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

  const { t } = useLang();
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
        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease }}>
          {words.map((w, wi) => (
            <span className="hero__word" key={w + wi}>
              {w}{' '}
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease }}>
          {t.hero.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease }}>
          <GlassButton href={href('/work')} variant="primary">
            {t.hero.primary}
          </GlassButton>
          <GlassButton href={href('/story')}>{t.hero.secondary}</GlassButton>
        </motion.div>
      </motion.div>

    </header>
  );
}
