
import { useEffect, useRef, useState } from 'react';

export default function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up',
  duration = 800,
  once = true,
}) {
  const element = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const currentElement = element.current;

    if (!currentElement) return undefined;

    // Respect reduced-motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (
      prefersReducedMotion ||
      !('IntersectionObserver' in window)
    ) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);

          if (once) {
            observer.unobserve(currentElement);
          }
        } else if (!once) {
          setVisible(false);
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    observer.observe(currentElement);

    return () => observer.disconnect();
  }, [once]);

  const directions = {
    up: 'translate-y-10',
    down: '-translate-y-10',
    left: 'translate-x-10',
    right: '-translate-x-10',
    zoom: 'scale-90',
    fade: '',
  };

  const hiddenTransform = directions[direction] ?? directions.up;

  return (
    <div
      ref={element}
      className={`
        ${className}
        transform-gpu transition-all ease-out
        ${visible
          ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
          : `${hiddenTransform} opacity-0`
        }
      `}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        willChange: visible ? 'auto' : 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}
