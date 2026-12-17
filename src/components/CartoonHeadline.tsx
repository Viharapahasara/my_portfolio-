import {motion, useReducedMotion} from 'motion/react';

interface CartoonHeadlineProps {
  text: string;
  as?: 'h1' | 'h2';
  className?: string;
  gradientClassName?: string;
  useGradient?: boolean;
  staggerDelay?: number;
  viewportTrigger?: boolean;
}

/**
 * Renders display text with a bouncy cartoon letter-by-letter spring entrance
 * and optional per-character gradient fill so background-clip: text works across transforms.
 */
export function CartoonHeadline({
  text,
  as = 'h1',
  className = '',
  gradientClassName = 'bg-gradient-to-b from-[#FF9E6D] via-[#F26522] to-[#7A3412]',
  useGradient = true,
  staggerDelay = 0.045,
  viewportTrigger = false,
}: CartoonHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const Tag = as;
  const chars = Array.from(text);
  const colorClasses = useGradient
    ? `bg-clip-text text-transparent ${gradientClassName}`
    : 'text-white';

  return (
    <Tag className={className} aria-label={text}>
      {chars.map((char, idx) => {
        if (char === ' ') {
          return (
            <span key={`space-${idx}`} aria-hidden="true" className="inline-block w-[0.28em]">
              &nbsp;
            </span>
          );
        }

        if (prefersReduced) {
          return (
            <span
              key={`${char}-${idx}`}
              aria-hidden="true"
              className={`inline-block ${colorClasses}`}
            >
              {char}
            </span>
          );
        }

        const initial = {
          opacity: 0,
          y: 26,
          scale: 0.72,
          rotate: idx % 2 === 0 ? -7 : 7,
        };
        const target = {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
        };

        return (
          <motion.span
            key={`${char}-${idx}`}
            aria-hidden="true"
            initial={initial}
            animate={viewportTrigger ? undefined : target}
            whileInView={viewportTrigger ? target : undefined}
            viewport={viewportTrigger ? {once: true, amount: 0.15} : undefined}
            transition={{
              type: 'spring',
              stiffness: 400,
              damping: 16,
              mass: 0.75,
              delay: idx * staggerDelay,
            }}
            className={`inline-block ${colorClasses}`}
          >
            {char}
          </motion.span>
        );
      })}
    </Tag>
  );
}
