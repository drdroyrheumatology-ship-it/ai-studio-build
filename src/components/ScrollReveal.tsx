import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface Props {
  children: React.ReactNode;
  delay?: number; // in ms, for staggered children
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
  key?: React.Key;
}

export default function ScrollReveal({ children, delay = 0, direction = 'up', className = '' }: Props) {
  const { ref, isVisible } = useScrollReveal(0.15);

  const directionMap = {
    up: 'translateY(40px)',
    down: 'translateY(-40px)',
    left: 'translateX(40px)',
    right: 'translateX(-40px)',
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate(0)' : directionMap[direction],
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}
