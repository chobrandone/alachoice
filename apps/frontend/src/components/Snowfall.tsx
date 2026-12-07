import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  holidaySeason,
  seasonDismissed,
  ANNOUNCEMENT_DISMISS_EVENT,
} from '@/lib/seasonal';

/**
 * Subtle, non-interactive snowfall for the festive season (Dec 1 – Jan 6).
 * - Off outside the season and when the user prefers reduced motion.
 * - Stops when the seasonal greeting banner is dismissed (shared dismissal).
 * - pointer-events-none and sits below the header, so it never blocks the UI.
 */
export function Snowfall() {
  const reduce = useReducedMotion();
  const { active, id } = holidaySeason();
  const [off, setOff] = useState(() => seasonDismissed(id));

  // Hide immediately when the greeting banner is dismissed (same session).
  useEffect(() => {
    const onDismiss = (e: Event) => {
      if ((e as CustomEvent).detail === id) setOff(true);
    };
    window.addEventListener(ANNOUNCEMENT_DISMISS_EVENT, onDismiss);
    return () => window.removeEventListener(ANNOUNCEMENT_DISMISS_EVENT, onDismiss);
  }, [id]);

  const flakes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        key: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 5,
        duration: 9 + Math.random() * 11,
        delay: -Math.random() * 20,
        drift: Math.round((Math.random() * 2 - 1) * 28),
        opacity: 0.2 + Math.random() * 0.45,
      })),
    [],
  );

  if (!active || reduce || off) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[45] overflow-hidden" aria-hidden>
      {flakes.map((f) => (
        <span
          key={f.key}
          className="ala-snowflake"
          style={
            {
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              // consumed by the keyframes in index.css for a gentle horizontal drift
              '--drift': `${f.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
