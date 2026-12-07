import { useEffect, useState } from 'react';
import { holidaySeason, seasonDismissed, ANNOUNCEMENT_DISMISS_EVENT } from '@/lib/seasonal';
import { cn } from '@/lib/cn';

/**
 * A small Santa cap that perches on the top-left corner of the logo during the
 * festive season (Dec 1 – Jan 6). Static (no motion), decorative only, and
 * hidden once the visitor dismisses the seasonal greeting — same gating as the
 * greeting bar and snowfall. Position/size come from `className` on the wrapper.
 */
export function SantaHat({ className }: { className?: string }) {
  const { active, id } = holidaySeason();
  const [off, setOff] = useState(() => seasonDismissed(id));

  useEffect(() => {
    const onDismiss = (e: Event) => {
      if ((e as CustomEvent).detail === id) setOff(true);
    };
    window.addEventListener(ANNOUNCEMENT_DISMISS_EVENT, onDismiss);
    return () => window.removeEventListener(ANNOUNCEMENT_DISMISS_EVENT, onDismiss);
  }, [id]);

  if (!active || off) return null;

  return (
    <span
      className={cn('pointer-events-none absolute z-10 -rotate-[18deg]', className)}
      aria-hidden
    >
      <svg viewBox="0 0 64 64" className="h-auto w-full drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]">
        {/* red cap sweeping from the fur trim up to the pom-pom */}
        <path d="M6 46 C 8 19, 31 5, 53 16 C 45 27, 24 38, 15 48 Z" fill="#D1372F" />
        {/* soft inner shading on the cap */}
        <path d="M6 46 C 8 19, 31 5, 53 16 C 40 20, 22 33, 15 48 Z" fill="#B82F26" opacity="0.5" />
        {/* white fur trim */}
        <rect x="2.5" y="43" width="35" height="12" rx="6" fill="#FEFEFE" />
        {/* pom-pom */}
        <circle cx="53" cy="15.5" r="6.8" fill="#FEFEFE" />
      </svg>
    </span>
  );
}
