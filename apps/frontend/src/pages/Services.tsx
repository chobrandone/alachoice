import { useTranslation } from 'react-i18next';
import { Seo } from '@/components/Seo';
import { Container, Section } from '@/components/ui/primitives';
import { Reveal } from '@/components/ui/Reveal';
import { Skeleton } from '@/components/ui/Skeleton';
import { PageHero } from '@/components/content/PageHero';
import { ServiceCard } from '@/components/content/ServiceCard';
import { useServices } from '@/lib/queries';

export default function Services() {
  const { t } = useTranslation();
  const { data: services, isLoading } = useServices();

  return (
    <>
      <Seo
        title="Business Services & Advisory in Cameroon"
        description="ALA offers eight service areas — corporate events, strategic communications, market entry, trade advisory, matchmaking, investment, mobility and training — in Douala, Cameroon."
      />
      <PageHero
        eyebrow={t('nav.services')}
        title={t('servicesPage.title')}
        intro={t('servicesPage.intro')}
      />
      <Section tone="grey">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-56 rounded-card" />)
              : (services ?? []).map((s, i) => (
                  <Reveal key={s.id} delay={i * 0.06}>
                    <ServiceCard service={s} />
                  </Reveal>
                ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
