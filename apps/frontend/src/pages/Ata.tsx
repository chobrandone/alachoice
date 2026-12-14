import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Container, Section } from '@/components/ui/primitives';
import { Button } from '@/components/ui/Button';
import { ServiceBody } from '@/components/content/ServiceBody';
import { PageHero } from '@/components/content/PageHero';
import { AtaGallery } from '@/components/content/AtaGallery';
import { usePage } from '@/lib/queries';
import { useLocalized } from '@/lib/i18nField';

export default function Ata() {
  const { i18n } = useTranslation();
  const localized = useLocalized();
  const { data: page } = usePage('ata');
  const fr = i18n.language?.startsWith('fr');
  const tr = (en: string, frr: string) => (fr ? frr : en);

  return (
    <>
      <Seo
        title="Africa Trade Accelerator"
        description={
          localized(page, 'seo_description') ||
          'Export readiness and market access for African companies — ALA’s flagship program.'
        }
      />
      <PageHero
        eyebrow="Program"
        title={localized(page, 'title') || 'Africa Trade Accelerator'}
        intro={localized(page, 'seo_description') || undefined}
        image={page?.hero_image_url || '/images/ata-douala-2026.jpg'}
      />
      <Section>
        <Container className="max-w-5xl">
          {page?.body_en ? (
            <ServiceBody html={localized(page, 'body')} />
          ) : (
            <p className="text-body text-ala-grey-500">
              Program details are being updated. Please check back soon or contact us for more
              information.
            </p>
          )}
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link to="/contact">
                {tr('Register interest', 'Manifester votre intérêt')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline-navy">
              <Link to="/contact">{tr('Talk to us about sponsorship', 'Parlons de parrainage')}</Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Event photo gallery, tabbed by edition */}
      <AtaGallery />

      {/* B2B Trade Platform hand-off */}
      <Section tone="navy">
        <Container className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-ala-gold">
              {tr('From readiness to real deals', 'De la préparation aux transactions réelles')}
            </p>
            <h2 className="mt-3 text-h2 text-white">
              {tr('A B2B Trade Platform is coming in 2027', 'Une plateforme commerciale B2B arrive en 2027')}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-white/80">
              {tr(
                'Once you are export-ready, the upcoming ALA B2B Trade Platform will connect you with verified international buyers and support every deal from introduction to delivery. Join the waitlist to get early access.',
                'Une fois prêt à l’export, la future plateforme commerciale B2B d’ALA vous connectera avec des acheteurs internationaux vérifiés et accompagnera chaque transaction de l’introduction à la livraison. Rejoignez la liste d’attente pour un accès anticipé.',
              )}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Button asChild size="lg">
              <Link to="/b2b-platform">
                {tr('Join the waitlist', 'Rejoindre la liste d’attente')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
