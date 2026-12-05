import { profile } from '@/content/profile';
import { GlassButton } from '@/components/Glass';
import Reveal from '@/components/Reveal';

export default function Footer() {
  return (
    <footer className="footer">
      <Reveal>
        <p className="footer__big">Let's build something, or climb something.</p>
        <div className="footer__actions">
          <GlassButton href={profile.email ? `mailto:${profile.email}` : '#work'} variant="primary">
            Get in touch
          </GlassButton>
          <GlassButton href={profile.github} external>
            GitHub
          </GlassButton>
        </div>
      </Reveal>
      <p className="footer__meta">
        © {new Date().getFullYear()} {profile.name} · Photos are my own
      </p>
    </footer>
  );
}
