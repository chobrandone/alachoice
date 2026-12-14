import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/ui/primitives';
import { cn } from '@/lib/cn';

/**
 * Year-tabbed photo gallery for the Africa Trade Accelerator.
 * Each edition is one entry in YEARS — to add 2027, drop its photos into
 * /public/images/ata/2027/ and add an entry below. Empty years render a
 * tasteful "coming soon" state so the tab can exist ahead of the event.
 */
type GalleryYear = {
  year: string;
  /** Photo file names under /images/ata/<year>/ (order is the display order). */
  photos: string[];
};

const years2026: string[] = Array.from(
  { length: 35 },
  (_, i) => `/images/ata/2026/ata-2026-${String(i + 1).padStart(2, '0')}.jpg`,
);

const YEARS: GalleryYear[] = [
  { year: '2026', photos: years2026 },
  // Next edition — add photos to /public/images/ata/2027/ then list them here.
  { year: '2027', photos: [] },
];

export function AtaGallery() {
  const { i18n } = useTranslation();
  const fr = i18n.language?.startsWith('fr');
  const tr = (en: string, frr: string) => (fr ? frr : en);

  // Default to the most recent year that actually has photos.
  const withPhotos = YEARS.filter((y) => y.photos.length > 0);
  const [active, setActive] = useState(
    (withPhotos[withPhotos.length - 1] ?? YEARS[0]).year,
  );
  const current = YEARS.find((y) => y.year === active) ?? YEARS[0];
  const photos = current.photos;

  const [lightbox, setLightbox] = useState<number | null>(null);
  const close = useCallback(() => setLightbox(null), []);
  const show = useCallback(
    (delta: number) =>
      setLightbox((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );

  // Keyboard navigation + scroll lock while the lightbox is open.
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') show(1);
      else if (e.key === 'ArrowLeft') show(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox, close, show]);

  return (
    <Section tone="grey" id="gallery">
      <Container>
        <SectionHeading
          align="center"
          eyebrow={tr('ATA in pictures', 'L’ATA en images')}
          title={tr('Event gallery', 'Galerie de l’événement')}
          intro={tr(
            'Moments from the Africa Trade Accelerator. A new tab is added for each edition.',
            'Des moments de l’Africa Trade Accelerator. Un nouvel onglet est ajouté pour chaque édition.',
          )}
          className="mb-10"
        />

        {/* Year tabs */}
        <div
          role="tablist"
          aria-label={tr('Gallery years', 'Années de la galerie')}
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {YEARS.map((y) => {
            const selected = y.year === active;
            return (
              <button
                key={y.year}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => {
                  setActive(y.year);
                  setLightbox(null);
                }}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                  selected
                    ? 'bg-ala-navy text-white shadow-soft'
                    : 'border border-ala-grey-200 bg-white text-ala-navy hover:border-ala-navy',
                )}
              >
                {y.year}
                {y.photos.length === 0 && (
                  <span className="ml-1.5 text-xs font-normal opacity-70">
                    {tr('soon', 'bientôt')}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {photos.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-card border border-dashed border-ala-grey-200 bg-white p-12 text-center">
            <p className="font-heading text-lg font-semibold text-ala-navy">
              {tr(
                `ATA ${current.year} is coming`,
                `L’ATA ${current.year} arrive`,
              )}
            </p>
            <p className="mt-2 text-body text-ala-grey-500">
              {tr(
                'Photos from this edition will appear here after the event.',
                'Les photos de cette édition apparaîtront ici après l’événement.',
              )}
            </p>
          </div>
        ) : (
          <div className="gap-4 [column-fill:_balance] sm:columns-2 lg:columns-3 xl:columns-4">
            {photos.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightbox(idx)}
                className="mb-4 block w-full overflow-hidden rounded-card border border-ala-grey-200 bg-white shadow-soft transition-shadow hover:shadow-soft-lg focus:outline-none focus:ring-2 focus:ring-ala-navy"
                aria-label={tr(
                  `Open photo ${idx + 1} of ${photos.length}`,
                  `Ouvrir la photo ${idx + 1} sur ${photos.length}`,
                )}
              >
                <img
                  src={src}
                  alt={tr(
                    `Africa Trade Accelerator ${current.year} — photo ${idx + 1}`,
                    `Africa Trade Accelerator ${current.year} — photo ${idx + 1}`,
                  )}
                  loading="lazy"
                  decoding="async"
                  className="w-full"
                />
              </button>
            ))}
          </div>
        )}
      </Container>

      {/* Lightbox */}
      {lightbox !== null && photos[lightbox] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={tr('Photo viewer', 'Visionneuse de photos')}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label={tr('Close', 'Fermer')}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              show(-1);
            }}
            aria-label={tr('Previous', 'Précédent')}
            className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-4"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure className="max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[lightbox]}
              alt={tr(
                `Africa Trade Accelerator ${current.year} — photo ${lightbox + 1}`,
                `Africa Trade Accelerator ${current.year} — photo ${lightbox + 1}`,
              )}
              className="mx-auto max-h-[82vh] w-auto rounded-card object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-white/70">
              {current.year} · {lightbox + 1} / {photos.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              show(1);
            }}
            aria-label={tr('Next', 'Suivant')}
            className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-4"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </Section>
  );
}
