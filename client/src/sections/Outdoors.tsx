import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useLang } from '@/i18n';
import { japanSummits, mountainNotes, vietnamSummits, type MountainNote, type Summit } from '@/content/mountains';
import { GlassCard } from '@/components/Glass';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import { asset } from '@/asset';
import { href } from '@/router';

// "Out there": opens with words from an old mountain note, then running, then the people met
// on the climbs. A route line and a ridge profile draw themselves as you scroll past, and the
// list of mountains, each with its written note, comes last.
export default function Outdoors() {
  const { t, lang } = useLang();
  const o = t.outdoors;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 70%'] });
  const route = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const ridge = useTransform(scrollYProgress, [0.25, 0.6], [0, 1]);
  const photoY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="outdoors" className="section outdoors" ref={ref} aria-labelledby="outdoors-title">
      <div className="section__head text-pane">
        <Reveal>
          <p className="eyebrow">{o.eyebrow}</p>
          <h2 id="outdoors-title" className="doodled">{o.title}
            <Doodle kind="peak" />
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="outdoors__quote">
          <blockquote>{o.quote}</blockquote>
          <a className="chapter__link" href={href(o.quoteLink.to)}>
            {o.quoteLink.label} →
          </a>
        </Reveal>
      </div>

      <div className="run">
        <Reveal>
          <GlassCard className="run__card">
            <h3>{o.runTitle}</h3>
            <p className="run__lead">{o.runLead}</p>
            <p>{o.runBody}</p>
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
            src={asset('images/tateyama-climb-800.webp')}
            srcSet={`${asset('images/tateyama-climb-800.webp')} 800w, ${asset('images/tateyama-climb-1400.webp')} 1400w`}
            sizes="(max-width: 900px) 100vw, 40vw"
            alt={o.climbPhotoAlt}
            loading="lazy"
            style={{ y: photoY }}
          />
        </div>
        <div className="climb__text">
          <Reveal className="text-pane">
            <h3>{o.climbTitle}</h3>
            {o.climbBody.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <svg className="ridge" viewBox="0 0 600 140" aria-hidden="true">
            <motion.path
              d="M0 130 L70 95 L110 110 L170 55 L210 75 L260 20 L300 50 L350 35 L400 85 L450 70 L520 115 L600 100"
              style={{ pathLength: ridge }}
            />
          </svg>
        </div>
      </div>

      <div className="peaks text-pane">
        <h3>{o.peaksTitle}</h3>
        <p className="peaks__group">{o.vietnam}</p>
        <PeakList rows={vietnamRows} readLabel={o.read} viOnly={lang === 'en' ? o.viOnly : undefined} />
        <p className="peaks__group">{o.japan}</p>
        <PeakList rows={japanRows} readLabel={o.read} viOnly={lang === 'en' ? o.viOnly : undefined} />
      </div>
    </section>
  );
}

type PeakRow = Summit & { note?: MountainNote };

// One timeline per country: summits with a note and summits without one share a row
// shape, newest year first. Array.prototype.sort is stable, so same-year rows keep
// their order from mountains.ts.
const byYearDesc = (a: PeakRow, b: PeakRow) => Number(b.year) - Number(a.year);
const vietnamRows: PeakRow[] = [
  ...mountainNotes.map((note) => ({ title: note.title, region: note.region, elevation: note.elevation, year: note.year, note })),
  ...vietnamSummits,
].sort(byYearDesc);
const japanRows: PeakRow[] = [...japanSummits].sort(byYearDesc);

function PeakList({ rows, readLabel, viOnly }: { rows: PeakRow[]; readLabel: string; viOnly?: string }) {
  return (
    <ul className="peaks__list">
      {rows.map((m, i) => {
        const body = (
          <>
            <span className="peak__year">{m.year}</span>
            <span className="peak__name">{m.title}</span>
            <span className="peak__meta">
              {m.region} · {m.elevation}
            </span>
          </>
        );
        return (
          <li key={m.note?.slug ?? m.title} className="peaks__item">
            <Reveal delay={i * 0.06}>
              {m.note ? (
                <a className="peak" href={href(`/writing/${m.note.slug}`)}>
                  {body}
                  <span className="peak__excerpt" lang="vi">
                    {m.note.paragraphs[0]}
                  </span>
                  <span className="peak__cta">
                    {readLabel}
                    {viOnly && <em> · {viOnly}</em>} <span className="peak__arrow" aria-hidden="true">→</span>
                  </span>
                </a>
              ) : (
                <div className="peak peak--static">{body}</div>
              )}
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
