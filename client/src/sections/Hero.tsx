import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { profile } from '@/content/profile';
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

  const words = profile.name.split(' ');

  return (
    <header id="top" className="hero" ref={ref}>
      <motion.div className="hero__photo" style={reduce ? undefined : { scale, y: photoY }}>
        <img
          src="./images/summit-1600.webp"
          srcSet="./images/summit-960.webp 960w, ./images/summit-1600.webp 1600w, ./images/summit-2400.webp 2400w"
          sizes="(max-width: 900px) 100vw, 60vw"
          alt="Me sitting on the rocky summit of Tateyama at dusk, looking out over the valleys toward the sea"
          fetchPriority="high"
        />
        <motion.div className="hero__dim" style={{ opacity: dim }} />
      </motion.div>

      <motion.div className="hero__content" style={reduce ? undefined : { y: textY }}>
        <motion.div
          className="hero__id glass"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}>
          <img src="./images/avatar-480.webp" alt="Portrait of Nguyen Hoang Anh" width={56} height={56} />
          <div>
            <p className="hero__role">{profile.role}</p>
            <p className="hero__native" lang="ja">{profile.nameNative}</p>
          </div>
        </motion.div>

        <h1 className="hero__name" aria-label={profile.name}>
          {words.map((w, wi) => (
            <span className="hero__word" key={w} aria-hidden="true">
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
          {profile.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease }}>
          <GlassButton href="#work" variant="primary">
            Work with me
          </GlassButton>
          <GlassButton href="#career">See my path</GlassButton>
        </motion.div>
      </motion.div>

      <motion.a
        href="#work"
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
