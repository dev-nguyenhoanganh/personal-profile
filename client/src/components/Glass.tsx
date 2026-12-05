import { useEffect, useRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

// "Liquid glass": frosted backdrop + an SVG displacement filter that bends what is behind
// the surface (Chromium only; other browsers keep the frosted look), an inner rim light,
// and a specular highlight that follows the pointer via CSS variables.

export function GlassFilterDefs() {
  useEffect(() => {
    // backdrop-filter: url(#…) is only honoured by Chromium-based browsers
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
    if (brands?.some((b) => b.brand === 'Chromium')) document.documentElement.classList.add('liquid');
  }, []);

  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="liquid-glass" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale="38" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

function useSpecular<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, []);
  return ref;
}

type CardProps<T extends ElementType> = { as?: T; children: ReactNode; className?: string } & Omit<
  ComponentPropsWithoutRef<T>,
  'as' | 'children' | 'className'
>;

export function GlassCard<T extends ElementType = 'div'>({ as, children, className = '', ...rest }: CardProps<T>) {
  const ref = useSpecular<HTMLElement>();
  const Tag = (as ?? 'div') as ElementType;
  return (
    <Tag ref={ref} className={`glass glass-card ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  external?: boolean;
  onClick?: () => void;
};

// Magnetic glass button: drifts toward the pointer with a spring, squashes on press.
export function GlassButton({ href, children, variant = 'ghost', external, onClick }: ButtonProps) {
  const ref = useSpecular<HTMLAnchorElement>();
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      className={`glass glass-btn glass-btn--${variant}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.96 }}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </motion.a>
  );
}
