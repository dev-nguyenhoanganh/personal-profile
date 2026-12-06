import { useEffect, useRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react';
import { motion } from 'motion/react';

// Cards are quiet paper surfaces. Buttons keep the "liquid glass" look: a frosted
// backdrop bent by an SVG displacement filter (Chromium only; other browsers keep the
// frosted look), a rim light, and a soft highlight that follows the pointer.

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
  const Tag = (as ?? 'div') as ElementType;
  return (
    <Tag className={`card ${className}`} {...rest}>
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

export function GlassButton({ href, children, variant = 'ghost', external, onClick }: ButtonProps) {
  const ref = useSpecular<HTMLAnchorElement>();
  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      className={`btn lg-btn btn--${variant}`}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.12 }}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </motion.a>
  );
}
