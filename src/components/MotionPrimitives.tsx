import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  type MotionStyle,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

export const HUD_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const HUD_SNAPPY = {
  type: 'spring' as const,
  stiffness: 500,
  damping: 34,
};

export const HUD_EASE = [0.22, 1, 0.36, 1] as const;

interface HudRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const HudReveal: React.FC<HudRevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 18,
}) => {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.42, delay, ease: HUD_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface TactileSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  style?: MotionStyle;
}

export const TactileSpotlightCard: React.FC<TactileSpotlightCardProps> = ({
  children,
  className = '',
  onClick,
  style,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const reduced = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      cardRef.current.style.setProperty('--mx', `${x}px`);
      cardRef.current.style.setProperty('--my', `${y}px`);
    });
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      whileHover={reduced ? undefined : { y: -2 }}
      whileTap={reduced || !onClick ? undefined : { scale: 0.99 }}
      transition={HUD_SPRING}
      style={style}
      className={`tactile-spotlight ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface SpringNumberProps {
  value: number;
  formatter: (n: number) => string;
  className?: string;
}

export const SpringNumber: React.FC<SpringNumberProps> = ({
  value,
  formatter,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const motionVal = useMotionValue(value);
  const springVal = useSpring(motionVal, {
    stiffness: 180,
    damping: 26,
    mass: 0.7,
  });
  const [display, setDisplay] = useState<string>(() => formatter(value));

  useEffect(() => {
    if (reduced) {
      setDisplay(formatter(value));
      return;
    }
    motionVal.set(value);
  }, [value, reduced, formatter, motionVal]);

  useEffect(() => {
    const unsub = springVal.on('change', (latest) => {
      setDisplay(formatter(Math.round(latest)));
    });
    return () => unsub();
  }, [springVal, formatter]);

  return <span className={`tabular-nums ${className}`}>{display}</span>;
};

export const TopScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left"
      style={{
        scaleX,
        backgroundColor: 'var(--accent)',
      }}
    />
  );
};
