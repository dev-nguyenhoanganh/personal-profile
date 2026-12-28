import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { motion } from 'motion/react';

// Quiet surfaces: a paper card with a hairline, and a plain button with a small press.
// (The file keeps its old name so imports stay the same.)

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
  return (
    <motion.a
      href={href}
      onClick={onClick}
      className={`btn btn--${variant}`}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.12 }}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </motion.a>
  );
}
