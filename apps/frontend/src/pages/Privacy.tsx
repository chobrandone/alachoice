import { useTranslation } from 'react-i18next';
import { Seo } from '@/components/Seo';
import { Container, Section } from '@/components/ui/primitives';
import { PageHero } from '@/components/content/PageHero';
import { useSiteSettings } from '@/lib/queries';

/**
 * Lightweight privacy notice referenced by the inquiry/newsletter forms.
 * Plain, factual summary of how ALA handles the details people submit.
 */
export default function Privacy() {
  const { i18n } = useTranslation();
  const fr = i18n.language?.startsWith('fr');
  const tr = (en: string, frr: string) => (fr ? frr : en);
  const { data: settings } = useSiteSettings();
  const contact = (settings?.contact ?? {}) as Record<string, string>;
  const email = contact.email ?? 'contacts@alachoice.com';

  return (
    <>
      <Seo
        title={tr('Privacy Policy', 'Politique de confidentialité')}
        description={tr(
          'How American Liaison in Africa collects and uses the information you submit through this website.',
          'Comment American Liaison in Africa collecte et utilise les informations que vous soumettez via ce site.',
        )}
      />
      <PageHero
        eyebrow={tr('Legal', 'Mentions légales')}
        title={tr('Privacy Policy', 'Politique de confidentialité')}
      />
      <Section>
        <Container className="prose-ala max-w-3xl">
          {fr ? (
            <>
              <p>
                American Liaison in Africa (ALA) respecte votre vie privée. Cette page explique
                comment nous traitons les informations que vous nous communiquez via ce site.
              </p>
              <h2>Informations que nous collectons</h2>
              <p>
                Lorsque vous remplissez un formulaire (demande ou newsletter), nous recueillons les
                coordonnées que vous fournissez — nom, e-mail, organisation, téléphone (facultatif)
                et le contenu de votre message.
              </p>
              <h2>Utilisation</h2>
              <p>
                Nous utilisons ces informations uniquement pour répondre à votre demande, vous
                fournir les services sollicités et, si vous vous êtes abonné(e), vous envoyer nos
                actualités. Nous ne vendons pas vos données.
              </p>
              <h2>Protection contre le spam</h2>
              <p>
                Ce site utilise Google reCAPTCHA pour limiter les envois automatisés ; votre
                utilisation est soumise à la politique de confidentialité et aux conditions de Google.
              </p>
              <h2>Vos droits</h2>
              <p>
                Pour consulter, corriger ou supprimer les informations que vous nous avez
                transmises, écrivez-nous à <a href={`mailto:${email}`}>{email}</a>.
              </p>
            </>
          ) : (
            <>
              <p>
                American Liaison in Africa (ALA) respects your privacy. This page explains how we
                handle the information you share with us through this website.
              </p>
              <h2>Information we collect</h2>
              <p>
                When you complete a form (an inquiry or the newsletter), we collect the contact
                details you provide — name, email, organization, phone (optional) and the content of
                your message.
              </p>
              <h2>How we use it</h2>
              <p>
                We use this information only to respond to your inquiry, provide the services you
                request, and — if you subscribed — send you our updates. We do not sell your data.
              </p>
              <h2>Spam protection</h2>
              <p>
                This site uses Google reCAPTCHA to reduce automated submissions; your use is subject
                to Google’s privacy policy and terms.
              </p>
              <h2>Your choices</h2>
              <p>
                To access, correct or delete the information you have sent us, email{' '}
                <a href={`mailto:${email}`}>{email}</a>.
              </p>
            </>
          )}
        </Container>
      </Section>
    </>
  );
}
