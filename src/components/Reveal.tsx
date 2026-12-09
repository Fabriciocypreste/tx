import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'fade';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

const VARIANT_OFFSETS: Record<
  RevealVariant,
  { x?: number; y?: number; scale?: number }
> = {
  up: { y: 22 },
  left: { x: -24 },
  right: { x: 24 },
  scale: { scale: 0.96, y: 12 },
  fade: {},
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
  duration?: number;
  as?: 'div' | 'article';
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
  duration = 0.65,
  as = 'div',
}: RevealProps) {
  const offset = VARIANT_OFFSETS[variant];
  const initial = { opacity: 0, ...offset };
  const visible = { opacity: 1, x: 0, y: 0, scale: 1 };
  const transition = {
    duration,
    delay: delayMs / 1000,
    ease: EDITORIAL_EASE,
  };

  if (as === 'article') {
    return (
      <motion.article
        initial={initial}
        whileInView={visible}
        viewport={{ once: true, amount: 'some' }}
        transition={transition}
        className={`will-change-transform ${className}`}
      >
        {children}
      </motion.article>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={visible}
      viewport={{ once: true, amount: 'some' }}
      transition={transition}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  className = '',
  staggerDelay = 0.075,
  delayChildren = 0.05,
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.55,
            ease: EDITORIAL_EASE,
          },
        },
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface GoldRuleRevealProps {
  className?: string;
  delayMs?: number;
}

export function GoldRuleReveal({
  className = '',
  delayMs = 0,
}: GoldRuleRevealProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.35 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.85,
        delay: delayMs / 1000,
        ease: EDITORIAL_EASE,
      }}
      className={`origin-left will-change-transform ${className}`}
    />
  );
}
