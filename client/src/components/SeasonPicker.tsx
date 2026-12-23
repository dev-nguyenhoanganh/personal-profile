import { useLang } from '@/i18n';
import { setSeasonChoice, useSeason, type SeasonChoice } from '@/season';

const OPTIONS: { id: SeasonChoice; icon: string }[] = [
  // a calendar: follow the date
  { id: 'auto', icon: 'M5 6.5h14V19H5zM5 10.5h14M9 4.5v3.5M15 4.5v3.5M9.5 15l1.8 1.8 3.4-3.6' },
  // a five-petalled blossom
  {
    id: 'spring',
    icon: 'M12 10.2c-2.6-1.6-2.6-5 0-6.2 2.6 1.2 2.6 4.6 0 6.2zM13.7 11.4c.7-3 3.9-4 5.9-2-.3 2.9-3.5 3.9-5.9 2zM13.1 13.5c3-.3 5 2.5 3.7 5-2.8.5-4.7-2.2-3.7-5zM10.9 13.5c1 2.8-.9 5.5-3.7 5-1.3-2.5.7-5.3 3.7-5zM10.3 11.4c-2.4 1.9-5.6.9-5.9-2 2-2 5.2-1 5.9 2z',
  },
  { id: 'summer', icon: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4' },
  // a maple leaf
  {
    id: 'autumn',
    icon: 'M12 21v-5.5M12 3l2 4 2.5-1-.7 4.6L20.5 9l-1 2.6 1.5 1.2-4.8 3.2H7.8L3 12.8l1.5-1.2-1-2.6 4.7 1.6L7.5 6l2.5 1z',
  },
  { id: 'winter', icon: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.8 4.8 12 7l2.2-2.2M9.8 19.2 12 17l2.2 2.2' },
  { id: 'off', icon: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM6.4 6.4l11.2 11.2' },
];

// What falls through the site: follow the calendar, pick a season, or switch it off
export default function SeasonPicker() {
  const { t } = useLang();
  const { choice, season } = useSeason();
  const c = t.season;
  const now = choice === 'auto' && season ? `${c.auto} · ${c[season]}` : c[choice];
  return (
    <div className="season" role="group" aria-label={c.title}>
      <p className="season__head">
        <span>{c.title}</span>
        <span className="season__now">{now}</span>
      </p>
      <div className="season__row">
        {OPTIONS.map(({ id, icon }) => (
          <button key={id} type="button" aria-pressed={choice === id} aria-label={c[id]} title={c[id]} onClick={() => setSeasonChoice(id)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d={icon} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
