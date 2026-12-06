import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CalendarDays, MapPin } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Container, Section } from '@/components/ui/primitives';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { PageHero } from '@/components/content/PageHero';

/**
 * Our Work — ALA's own corporate & institutional projects, shown as case studies.
 *
 * NOTE: the two lead projects below are placeholders pending ALA's confirmation
 * of official event names, ALA's exact role, rights-cleared photos and
 * publishable outcomes. Replace the placeholder copy / imagery before treating
 * this as final. (See the December 2026 audit brief, section 3.)
 */
export default function OurWork() {
  const { t, i18n } = useTranslation();
  const fr = i18n.language?.startsWith('fr');
  const tr = (en: string, frr: string) => (fr ? frr : en);

  const projects = [
    {
      title: tr(
        'AmCham Cameroon Women Empowerment Gala',
        'Gala AmCham Cameroun pour l’autonomisation des femmes',
      ),
      role: tr('Produced by ALA', 'Produit par ALA'),
      city: tr('Douala, Cameroon', 'Douala, Cameroun'),
      date: tr('Date to confirm', 'Date à confirmer'),
      summary: tr(
        'Corporate gala produced for AmCham Cameroon. Case study — brief, ALA’s role, scope delivered and verified results — to be confirmed with ALA before publication.',
        'Gala corporate produit pour AmCham Cameroun. Étude de cas — brief, rôle d’ALA, prestations livrées et résultats vérifiés — à confirmer avec ALA avant publication.',
      ),
    },
    {
      title: tr('USAID Investment Summit, Douala', 'Sommet USAID sur l’investissement, Douala'),
      role: tr('Produced by ALA', 'Produit par ALA'),
      city: tr('Douala, Cameroon', 'Douala, Cameroun'),
      date: tr('Date to confirm', 'Date à confirmer'),
      summary: tr(
        'Institutional investment summit organized in Douala. Confirm official event name, credits, photo rights and publishable outcomes with ALA before this goes live.',
        'Sommet institutionnel sur l’investissement organisé à Douala. Confirmez le nom officiel, les crédits, les droits photo et les résultats publiables avec ALA avant la mise en ligne.',
      ),
    },
  ];

  return (
    <>
      <Seo
        title={tr('Our Work', 'Nos réalisations')}
        description={tr(
          'Selected corporate and institutional events, communications and advisory engagements delivered by American Liaison in Africa.',
          'Une sélection d’événements corporate et institutionnels, de missions de communication et de conseil réalisés par American Liaison in Africa.',
        )}
      />
      <PageHero eyebrow={t('nav.ourWork')} title={t('work.title')} intro={t('work.intro')} />

      <Section tone="grey">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border border-ala-grey-200 bg-white shadow-soft">
                  <div className="flex aspect-[16/9] items-center justify-center bg-ala-navy/5 text-sm font-medium text-ala-grey-500">
                    {tr('Project photo — to be added', 'Photo du projet — à ajouter')}
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <span className="inline-flex w-fit rounded-full bg-ala-red/10 px-3 py-1 text-xs font-semibold text-ala-red">
                      {p.role}
                    </span>
                    <h2 className="mt-4 font-heading text-xl font-semibold text-ala-navy">{p.title}</h2>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ala-grey-500">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" /> {p.city}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4" /> {p.date}
                      </span>
                    </div>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-ala-grey-500">{p.summary}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-ala-grey-500">{t('work.empty')}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link to="/contact">{t('common.discussProject')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline-navy">
              <Link to="/gallery">{tr('View the gallery', 'Voir la galerie')}</Link>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
