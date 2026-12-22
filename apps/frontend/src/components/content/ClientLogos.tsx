import { useTranslation } from 'react-i18next';
import { Container, Section, SectionHeading } from '@/components/ui/primitives';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

/**
 * "Clients & partners" logo strip. Logos are static site assets in
 * /public/images/clients, shown in uniform white cards (object-contain) so the
 * mixed backgrounds and aspect ratios read consistently.
 */
const CLIENTS: { src: string; alt: string; wide?: boolean; imgClassName?: string }[] = [
  { src: '/images/clients/client-01.jpg', alt: 'UNESCO & Racines Heritage Foundation', wide: true },
  { src: '/images/clients/client-07.jpg', alt: 'World Bank Group' },
  { src: '/images/clients/iom-onu-migration.png', alt: 'IOM — UN Migration' },
  { src: '/images/clients/usaid.png', alt: 'USAID' },
  { src: '/images/clients/us-embassy-yaounde.png', alt: 'U.S. Embassy Yaoundé' },
  { src: '/images/clients/client-05.png', alt: 'CEDEAO / ECOWAS' },
  { src: '/images/clients/client-04.jpg', alt: 'AmCham Cameroon', imgClassName: 'scale-[1.6]' },
  { src: '/images/clients/client-06.png', alt: 'Montgomery County, Maryland' },
  { src: '/images/clients/client-08.png', alt: 'Port Authority of Douala' },
  { src: '/images/clients/wapecc.png', alt: 'West Africa Power and Energy Cooperation Conference (WAPECC)' },
  { src: '/images/clients/client-02.jpg', alt: 'Autism Community of Africa' },
  { src: '/images/clients/client-09.jpg', alt: 'DISULT — Cabinet de consultation' },
  { src: '/images/clients/ace-finance-sa.png', alt: 'ACE Finance SA' },
  { src: '/images/clients/lana-bio-cosmetics.jpg', alt: 'Lana Bio Cosmetics' },
  { src: '/images/clients/nicetech.jpeg', alt: 'NiceTech Solution Finders' },
  { src: '/images/clients/client-03.jpg', alt: 'Client logo' },
  { src: '/images/clients/client-10.jpg', alt: 'Client logo' },
];

export function ClientLogos({ tone }: { tone?: 'grey' }) {
  const { i18n } = useTranslation();
  const fr = i18n.language?.startsWith('fr');
  const tr = (en: string, frr: string) => (fr ? frr : en);

  return (
    <Section tone={tone}>
      <Container>
        <SectionHeading
          align="center"
          eyebrow={tr('They trust us', 'Ils nous font confiance')}
          title={tr('Clients & partners', 'Clients et partenaires')}
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CLIENTS.map((c, i) => (
            <Reveal key={c.src} delay={(i % 4) * 0.05} as="div" className={cn(c.wide && 'col-span-2')}>
              <div className="flex h-28 items-center justify-center rounded-card border border-ala-grey-200 bg-white p-5 shadow-soft transition-shadow hover:shadow-soft-lg">
                <img
                  src={c.src}
                  alt={c.alt}
                  loading="lazy"
                  className={cn('max-h-full max-w-full object-contain', c.imgClassName)}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
