import type { Milestone } from '@/content/milestones';
import { logos } from '@/content/logos';
import { GlassCard } from '@/components/Glass';
import Timeline from '@/components/Timeline';
import { useLang } from '@/i18n';
import { asset } from '@/asset';

type Kind = 'work' | 'study';

// stands in for a logo until there is one in content/logos.ts
const placeholder: Record<Kind, string> = {
  work: 'M4 8.5h16v10.5H4zM9 8.5V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.5M4 13h16',
  study: 'M2.5 9.5 12 5l9.5 4.5L12 14zM6.5 11.5V16c1.6 1.4 3.5 2 5.5 2s3.9-.6 5.5-2v-4.5M21.5 9.5V15',
};

// Workplaces or schools on a timeline, each card headed by a round logo beside its title.
export default function Milestones({ kind, label, items }: { kind: Kind; label: string; items: Milestone[] }) {
  const { lang } = useLang();
  const labelId = `milestones-${kind}`;
  return (
    <div className="milestones">
      <h3 id={labelId} className="milestones__label text-pane">
        {label}
      </h3>
      <Timeline
        labelledBy={labelId}
        stops={items.map((m) => ({
          id: m.id,
          content: (
            <GlassCard as="article" className="milestone">
              <header className="milestone__head">
                <span className="milestone__logo" aria-hidden="true">
                  {logos[m.id] ? (
                    <img src={asset(logos[m.id])} alt="" width={48} height={48} loading="lazy" />
                  ) : (
                    <svg viewBox="0 0 24 24" width="22" height="22">
                      <path d={placeholder[kind]} />
                    </svg>
                  )}
                </span>
                <div>
                  <h4>{m.title[lang]}</h4>
                  <p className="milestone__meta">{m.meta[lang]}</p>
                </div>
              </header>
              <div className="milestone__text">
                {m.note && <p className="milestone__note">{m.note[lang]}</p>}
                {m.classes && (
                  <ul className={m.classes.some((c) => c.note) ? 'milestone__classes' : 'chips'}>
                    {m.classes.map((c) => (
                      <li key={c.name}>
                        {c.note ? (
                          <>
                            <strong>{c.name}</strong>
                            <p className="milestone__note">{c.note[lang]}</p>
                          </>
                        ) : (
                          c.name
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </GlassCard>
          ),
        }))}
      />
    </div>
  );
}
