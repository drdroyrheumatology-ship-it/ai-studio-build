import React, { useEffect, useRef, useState } from 'react';

// Single global IntersectionObserver instance for optimal performance
let globalObserver: IntersectionObserver | null = null;
const observerCallbacks = new Map<Element, (isVisible: boolean) => void>();

const getGlobalObserver = () => {
  if (typeof window === 'undefined') return null;
  if (!globalObserver) {
    globalObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const callback = observerCallbacks.get(entry.target);
          if (callback) {
            // Is visible when intersecting (entry.isIntersecting is true)
            // Resets back to hidden when it leaves the viewport (entry.isIntersecting is false)
            callback(entry.isIntersecting);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px',
      }
    );
  }
  return globalObserver;
};

interface ScrollAnimateSectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  as?: 'section' | 'div';
}

export const ScrollAnimateSection: React.FC<ScrollAnimateSectionProps> = ({
  id,
  className = '',
  children,
  as = 'section',
}) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = getGlobalObserver();
    if (!observer) return;

    const callback = (visible: boolean) => {
      setIsVisible(visible);
    };

    observerCallbacks.set(el, callback);
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      observerCallbacks.delete(el);
    };
  }, []);

  const Component = as;

  return (
    <Component
      ref={ref as any}
      id={id}
      className={`transition-all duration-500 ease-out will-change-transform ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </Component>
  );
};

export default ScrollAnimateSection;
