import { useLang } from '@/i18n';
import Reveal from '@/components/Reveal';
import HobbySlider from '@/components/HobbySlider';
import Doodle from '@/components/Doodle';

// Home: the things I do away from the screen. The heading pane puts the title and the lead side
// by side so the words fill it; the hobbies themselves take turns on the slider below.
export default function Hobbies() {
  const { t } = useLang();
  const h = t.explore.hobbies;
  return (
    <section className="section hobbies" aria-labelledby="hobbies-title">
      <Reveal className="hobbies__head text-pane">
        <h2 id="hobbies-title" className="hobbies__title doodled">
          {h.title}
          <Doodle kind="leaf" />
        </h2>
        <div className="hobbies__lead">
          {h.lead.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <HobbySlider items={h.items} label={h.title} labels={{ prev: h.prev, next: h.next, more: h.more }} />
      </Reveal>
    </section>
  );
}
