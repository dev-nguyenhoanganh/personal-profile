import { useLang } from '@/i18n';
import { href } from '@/router';
import { navigation, navLabel, type NavItem } from '@/content/navigation';
import { GlassButton } from '@/components/Glass';
import Seeker from '@/components/Seeker';

// A few corners of the site to wander into instead, taken from the sidebar menu.
const SUGGESTED = ['story', 'photography', 'writing'];
const flatten = (items: NavItem[]): NavItem[] => items.flatMap((i) => [i, ...flatten(i.children ?? [])]);
const suggestions = flatten(navigation.flatMap((g) => g.items)).filter((i) => SUGGESTED.includes(i.id));

// Shown for any address that matches no page (Firebase rewrites to index.html, Pages serves 404.html).
export default function NotFound() {
  const { t, lang } = useLang();
  const n = t.notFound;
  return (
    <main id="main" className="section page not-found">
      <div className="text-pane not-found__pane">
        <Seeker className="not-found__art" />
        <div className="not-found__text">
          <p className="eyebrow">{n.eyebrow}</p>
          <h1 className="not-found__title">{n.title}</h1>
          <p className="not-found__body">{n.body}</p>
          <div className="not-found__actions">
            <GlassButton href={href('/')} variant="primary">
              {n.home}
            </GlassButton>
            {suggestions.map((i) => (
              <GlassButton key={i.id} href={href(i.path)}>
                {navLabel(i.label, t, lang)}
              </GlassButton>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
