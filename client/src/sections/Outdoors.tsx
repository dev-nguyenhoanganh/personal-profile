import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { running, summits } from '@/content/profile';
import { GlassCard } from '@/components/Glass';
import Reveal from '@/components/Reveal';

// Running and climbing. A route line draws itself as you scroll past, then turns into
// the ridge profile of the mountains below it.
export default function Outdoors() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 70%'] });
  const route = useTransform(scrollYProgress, [0, 0.45], [0, 1]);
  const ridge = useTransform(scrollYProgress, [0.35, 0.85], [0, 1]);
  const photoY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="outdoors" className="section outdoors" ref={ref} aria-labelledby="outdoors-title">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">Hobby 02 & 03</p>
          <h2 id="outdoors-title">Running & climbing</h2>
        </Reveal>
      </div>

      <div className="run">
        <Reveal>
          <GlassCard className="run__card">
            <h3>Running</h3>
            <p className="run__lead">{running.lead}</p>
            <p>{running.body}</p>
          </GlassCard>
        </Reveal>
        <svg className="run__route" viewBox="0 0 600 220" aria-hidden="true">
          <path className="route-ghost" d="M10 170 C 90 40, 160 210, 240 120 S 380 20, 430 110 S 540 200, 590 60" />
          <motion.path
            className="route-line"
            d="M10 170 C 90 40, 160 210, 240 120 S 380 20, 430 110 S 540 200, 590 60"
            style={{ pathLength: route }}
          />
        </svg>
      </div>

      <div className="climb">
        <div className="climb__photo">
          <motion.img
            src="./images/tateyama-climb-800.webp"
            srcSet="./images/tateyama-climb-800.webp 800w, ./images/tateyama-climb-1400.webp 1400w"
            sizes="(max-width: 900px) 100vw, 40vw"
            alt="Me smiling on a ridge of Tateyama at dawn, wearing a checked scarf, with mountain ranges behind"
            loading="lazy"
            style={{ y: photoY }}
          />
        </div>
        <div className="climb__text">
          <Reveal>
            <h3>Climbing</h3>
            <p>
              My favourite climbs so far are in Japan. I start before dawn for the light, and come back down with more photos than
              I can edit.
            </p>
          </Reveal>
          <svg className="ridge" viewBox="0 0 600 140" aria-hidden="true">
            <motion.path
              d="M0 130 L70 95 L110 110 L170 55 L210 75 L260 20 L300 50 L350 35 L400 85 L450 70 L520 115 L600 100"
              style={{ pathLength: ridge }}
            />
          </svg>
          <ul className="summits">
            {summits.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.1}>
                <li>
                  <span className="summits__name">{s.name}</span>
                  <span className="summits__detail">{s.detail}</span>
                  <span className="summits__date">{s.date}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
