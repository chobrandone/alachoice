/**
 * Baseline content for the ALA site. Bilingual EN/FR. This is the editable
 * starting point — everything here can be changed from the admin panel after
 * seeding (or re-seeded from this file).
 *
 * Revised per the December 2026 website audit brief:
 *  - Positioning leads with business services (events + communications first),
 *    not visa/student messaging. AI removed from the public offering.
 *  - Eight service areas; copy clarified (business setup support, administrative
 *    support for visa applications, "relevant authorities", no guaranteed deals).
 *  - Events corrected to the organizers' real dates/locations; ALA's role is
 *    stated separately and stale registration links retired.
 *  - Unverified statistics removed (re-add verified numbers in admin).
 *
 * Still to confirm with ALA (left as sensible placeholders):
 *  - A single authentic, rights-cleared hero photo (currently a stock image).
 *  - Real office hours/timezone and named leadership.
 *  - Our Work case-study details, photos and results.
 */

/**
 * Brand images in this project's Supabase Storage (bucket `media`, path prefix
 * `alachoice/<year>/<month>/<file>`). Helper builds the public URL.
 */
const MEDIA_BASE =
  'https://bihhaxezlkgusionmlwm.supabase.co/storage/v1/object/public/media/alachoice/';
const media = (p: string) => MEDIA_BASE + p;

export const siteSettings: { key: string; value_json: Record<string, unknown> }[] = [
  {
    key: 'contact',
    value_json: {
      email: 'contacts@alachoice.com',
      email_admin: 'administrator@alachoice.com',
      phone_us: '+1 945 276 7857',
      phone_cm: '+237 676 936 019',
      address: 'Bonaberi, Douala, Cameroon',
      // TODO: confirm real office hours & timezone with ALA before launch.
      hours: 'Mon–Fri 08:00–18:00 (WAT)',
    },
  },
  {
    key: 'socials',
    // Fill exact profile URLs from the admin Site Settings module.
    value_json: { facebook: '', x: '', youtube: '', linkedin: '' },
  },
  {
    key: 'brand',
    value_json: {
      blurb:
        'American Liaison in Africa is a bilingual business services and advisory firm in Douala, Cameroon — corporate and institutional events, communications, market entry, trade, matchmaking, investment, mobility and training.',
    },
  },
  {
    key: 'popup',
    value_json: {
      enabled: true,
      delay_ms: 8000,
      title_en: 'Discuss your project',
      title_fr: 'Parlons de votre projet',
      body_en:
        'Planning an event, entering a new market or preparing to export? Tell us about your project and our bilingual team will reply shortly.',
      body_fr:
        "Un événement à organiser, un nouveau marché à aborder ou un projet d'export ? Présentez-nous votre projet et notre équipe bilingue vous répondra sous peu.",
    },
  },
  {
    key: 'seo',
    value_json: {
      default_title: 'Business Services & Advisory in Cameroon',
      default_description:
        'ALA is a bilingual firm in Douala offering corporate events, communications, market entry, trade advisory, matchmaking, investment, mobility and training.',
    },
  },
];

export const heroSlides = [
  {
    eyebrow_en: 'American Liaison in Africa',
    eyebrow_fr: 'American Liaison in Africa',
    title_en: 'Business Services for Cameroon and International Markets',
    title_fr: "Services aux entreprises au Cameroun et à l'international",
    subtitle_en:
      'American Liaison in Africa (ALA) is a bilingual business services and advisory firm based in Douala, Cameroon. We help businesses and institutions deliver corporate and institutional events, communicate with stakeholders, enter new markets, prepare for international trade, and build business partnerships.',
    subtitle_fr:
      "American Liaison in Africa (ALA) est une agence bilingue de services et de conseil aux entreprises basée à Douala, au Cameroun. Nous aidons entreprises et institutions à organiser des événements corporate et institutionnels, à communiquer avec leurs parties prenantes, à aborder de nouveaux marchés, à se préparer au commerce international et à nouer des partenariats d'affaires.",
    // Authentic ALA event photo (ATA Douala 2026), served as a static site asset.
    image_url: '/images/ata-douala-2026.jpg',
    cta_primary_label: 'Discuss Your Project',
    cta_primary_url: '/contact',
    cta_secondary_label: 'See Our Work',
    cta_secondary_url: '/our-work',
    sort_order: 0,
    is_published: true,
  },
];

// The eight ALA service areas (audit order: events & communications first).
// Each is one service with an icon, cover image and a rich body whose
// <section class="svc-group"> blocks render as "what you get" cards.
export const services = [
  {
    slug: 'corporate-institutional-events',
    icon_name: 'calendar-check',
    title_en: 'Corporate & Institutional Events',
    title_fr: 'Événements corporate et institutionnels',
    cover_image_url: media('2025/04/Blue-Modern-Business-Conference-Promotion-Newsletter-3.jpg'),
    excerpt_en:
      'Retreats, product launches, brand activations, galas, forums and summits — planned, produced and delivered end to end.',
    excerpt_fr:
      'Séminaires, lancements de produits, activations de marque, galas, forums et sommets — conçus, produits et livrés de bout en bout.',
    body_en:
      '<p>We plan and produce corporate and institutional events of every scale — from executive retreats to galas, forums and summits — managing concept, logistics, suppliers and on-site delivery so the day runs flawlessly. This service is for companies, institutions and organizations that need a professional partner to deliver a memorable, well-run event. After an inquiry, we scope your objectives, propose a concept and budget, then plan, produce and report.</p>' +
      '<section class="svc-group"><h3>Retreats & conferences</h3><p>End-to-end planning and production of executive retreats, conferences and forums.</p></section>' +
      '<section class="svc-group"><h3>Product launches & activations</h3><p>Launch events and brand activations that bring your product and story to life.</p></section>' +
      '<section class="svc-group"><h3>Galas & institutional events</h3><p>Formal galas, ceremonies and institutional gatherings, managed with care.</p></section>' +
      '<section class="svc-group"><h3>Forums & summits</h3><p>Multi-stakeholder forums and summits, from programme design to logistics.</p></section>',
    body_fr:
      '<p>Nous concevons et produisons des événements corporate et institutionnels de toute envergure — du séminaire de direction aux galas, forums et sommets — en gérant le concept, la logistique, les prestataires et la coordination sur place pour que tout se déroule parfaitement. Ce service s’adresse aux entreprises, institutions et organisations qui ont besoin d’un partenaire professionnel pour livrer un événement mémorable et bien orchestré. Après votre demande, nous cadrons vos objectifs, proposons un concept et un budget, puis planifions, produisons et rendons compte.</p>' +
      '<section class="svc-group"><h3>Séminaires & conférences</h3><p>Planification et production de séminaires de direction, conférences et forums.</p></section>' +
      '<section class="svc-group"><h3>Lancements & activations</h3><p>Événements de lancement et activations de marque qui donnent vie à votre produit.</p></section>' +
      '<section class="svc-group"><h3>Galas & événements institutionnels</h3><p>Galas, cérémonies et rencontres institutionnelles, gérés avec soin.</p></section>' +
      '<section class="svc-group"><h3>Forums & sommets</h3><p>Forums et sommets multi-acteurs, du programme à la logistique.</p></section>',
    sort_order: 0,
    is_published: true,
  },
  {
    slug: 'strategic-communications',
    icon_name: 'megaphone',
    title_en: 'Strategic Communications',
    title_fr: 'Communication stratégique',
    cover_image_url: media(
      '2025/04/mature-business-coach-or-speaker-make-flip-chart-presentation-to-diverse-businesspeople-at-meeting.jpg',
    ),
    excerpt_en:
      'Messaging, launch and event communications, and stakeholder outreach that make your message land clearly.',
    excerpt_fr:
      'Messages clés, communication de lancement et d’événement, et relations avec les parties prenantes pour un message qui porte.',
    body_en:
      '<p>We help businesses and institutions say the right thing to the right audience. From core messaging to launch and event communications and stakeholder outreach, we shape and deliver communications that are clear, bilingual and on-brand. This service is for organizations preparing a launch, an event or an engagement campaign. After an inquiry, we agree the audience and goals, develop the messaging and plan, and support delivery.</p>' +
      '<section class="svc-group"><h3>Messaging & positioning</h3><p>Developing clear core messages and positioning for your audiences.</p></section>' +
      '<section class="svc-group"><h3>Launch & event communications</h3><p>Communications plans and materials for launches and events.</p></section>' +
      '<section class="svc-group"><h3>Stakeholder outreach</h3><p>Engaging partners, institutions and the public around your initiative.</p></section>',
    body_fr:
      '<p>Nous aidons entreprises et institutions à dire ce qu’il faut, à la bonne audience. Des messages clés à la communication de lancement et d’événement en passant par les relations avec les parties prenantes, nous élaborons et déployons une communication claire, bilingue et fidèle à votre marque. Ce service s’adresse aux organisations qui préparent un lancement, un événement ou une campagne d’engagement. Après votre demande, nous définissons l’audience et les objectifs, développons les messages et le plan, et accompagnons la mise en œuvre.</p>' +
      '<section class="svc-group"><h3>Messages & positionnement</h3><p>Définir des messages clés clairs et un positionnement pour vos audiences.</p></section>' +
      '<section class="svc-group"><h3>Communication de lancement & d’événement</h3><p>Plans et supports de communication pour vos lancements et événements.</p></section>' +
      '<section class="svc-group"><h3>Relations avec les parties prenantes</h3><p>Mobiliser partenaires, institutions et public autour de votre initiative.</p></section>',
    sort_order: 1,
    is_published: true,
  },
  {
    slug: 'market-entry-business-expansion',
    icon_name: 'target',
    title_en: 'Market Entry & Business Expansion',
    title_fr: 'Entrée sur le marché et expansion',
    cover_image_url: media(
      '2025/04/business-team-consultant-working-with-new-startup-growth-project-plan-and-discussion-analyzing-for.jpg',
    ),
    excerpt_en:
      'Market research, business setup support and local representation to help you enter a new market or grow in an existing one.',
    excerpt_fr:
      'Études de marché, accompagnement à la création d’entreprise et représentation locale pour entrer sur un nouveau marché ou s’y développer.',
    body_en:
      '<p>From first research to on-the-ground representation, we help you understand a market, set up for it, and grow. This service is for companies entering Cameroon or regional markets, or expanding within them. After an inquiry, we assess the opportunity and give you a clear, practical plan — we coordinate specialists for legal, tax and certification matters rather than providing those services ourselves.</p>' +
      '<section class="svc-group"><h3>Market research</h3><p>Researching target markets, demand, competition and the regulatory environment for your project.</p></section>' +
      '<section class="svc-group"><h3>Business setup support</h3><p>Coordinating the steps to set up, working with partner firms on legal and tax matters.</p></section>' +
      '<section class="svc-group"><h3>Expansion strategies</h3><p>Practical strategies for entering a new market or growing in an existing one.</p></section>' +
      '<section class="svc-group"><h3>Local representation</h3><p>Acting as your local point of contact and representative on the ground.</p></section>',
    body_fr:
      '<p>De la première étude de marché à la représentation sur le terrain, nous vous aidons à comprendre un marché, à vous y implanter et à vous développer. Ce service s’adresse aux entreprises qui abordent le Cameroun ou les marchés régionaux, ou qui s’y développent. Après votre demande, nous évaluons l’opportunité et vous remettons un plan clair et concret — nous coordonnons des spécialistes pour le juridique, le fiscal et la certification plutôt que de fournir nous-mêmes ces prestations.</p>' +
      '<section class="svc-group"><h3>Études de marché</h3><p>Étudier marchés cibles, demande, concurrence et environnement réglementaire de votre projet.</p></section>' +
      '<section class="svc-group"><h3>Accompagnement à la création d’entreprise</h3><p>Coordonner les étapes de création, en lien avec des cabinets partenaires pour le juridique et le fiscal.</p></section>' +
      '<section class="svc-group"><h3>Stratégies d’expansion</h3><p>Des stratégies concrètes pour entrer sur un nouveau marché ou s’y développer.</p></section>' +
      '<section class="svc-group"><h3>Représentation locale</h3><p>Agir comme votre point de contact local et représentant sur le terrain.</p></section>',
    sort_order: 2,
    is_published: true,
  },
  {
    slug: 'international-trade-export-advisory',
    icon_name: 'ship',
    title_en: 'International Trade & Export Advisory',
    title_fr: 'Commerce international et conseil à l’export',
    cover_image_url: media('2025/04/ImportExport2.jpeg'),
    excerpt_en:
      'Export readiness, trade documentation and market access — helping companies reach buyers abroad, especially in the United States.',
    excerpt_fr:
      'Préparation à l’export, documentation commerciale et accès aux marchés — pour aider les entreprises à atteindre des acheteurs à l’étranger, en particulier aux États-Unis.',
    body_en:
      '<p>We help companies get export-ready and reach international buyers — handling the preparation, documentation and connections that cross-border trade requires, with a focus on the United States. This service is for producers and companies that want to export. After an inquiry, we assess your export readiness and outline the steps, documentation and introductions needed; we do not guarantee a sale.</p>' +
      '<section class="svc-group"><h3>Export-readiness assessment</h3><p>Assessing products, capacity and documentation so you are ready to sell internationally.</p></section>' +
      '<section class="svc-group"><h3>Trade documentation</h3><p>Practical support with the documents involved in importing and exporting goods.</p></section>' +
      '<section class="svc-group"><h3>Standards & certifications</h3><p>Guidance on the standards, registrations, labelling and certifications a target market requires (coordinated with specialists).</p></section>' +
      '<section class="svc-group"><h3>Market access</h3><p>Helping you reach buyers and markets abroad, particularly in the United States.</p></section>',
    body_fr:
      '<p>Nous aidons les entreprises à se préparer à l’export et à atteindre des acheteurs internationaux — en prenant en charge la préparation, la documentation et les mises en relation qu’exige le commerce transfrontalier, avec un accent sur les États-Unis. Ce service s’adresse aux producteurs et entreprises qui souhaitent exporter. Après votre demande, nous évaluons votre préparation à l’export et détaillons les étapes, documents et introductions nécessaires ; nous ne garantissons pas une vente.</p>' +
      '<section class="svc-group"><h3>Évaluation de préparation à l’export</h3><p>Évaluer produits, capacité et documentation pour être prêt à vendre à l’international.</p></section>' +
      '<section class="svc-group"><h3>Documentation commerciale</h3><p>Un appui concret sur les documents liés à l’import et à l’export de marchandises.</p></section>' +
      '<section class="svc-group"><h3>Normes & certifications</h3><p>Des conseils sur les normes, enregistrements, étiquetages et certifications exigés par le marché cible (en lien avec des spécialistes).</p></section>' +
      '<section class="svc-group"><h3>Accès au marché</h3><p>Vous aider à atteindre acheteurs et marchés à l’étranger, en particulier aux États-Unis.</p></section>',
    sort_order: 3,
    is_published: true,
  },
  {
    slug: 'business-matchmaking-partnerships',
    icon_name: 'handshake',
    title_en: 'Business Matchmaking & Strategic Partnerships',
    title_fr: 'Mise en relation et partenariats stratégiques',
    cover_image_url: media('2025/04/consultant-greeting-international-client-with-handshake-after-partnership.jpg'),
    excerpt_en:
      'Buyer, supplier, distributor and partner introductions — the right people, in the right market, at the right time.',
    excerpt_fr:
      'Introductions d’acheteurs, fournisseurs, distributeurs et partenaires — les bonnes personnes, sur le bon marché, au bon moment.',
    body_en:
      '<p>We make qualified introductions between you and the buyers, suppliers, distributors and partners that fit your products and goals. This service is for companies looking for trusted counterparts in a new market. After an inquiry, we clarify what you are looking for and arrange relevant introductions; the commercial agreement remains between you and your counterpart.</p>' +
      '<section class="svc-group"><h3>Buyer & supplier connections</h3><p>Connecting you with buyers or suppliers that match your products, volumes and standards.</p></section>' +
      '<section class="svc-group"><h3>Distributor identification</h3><p>Identifying and shortlisting distributors or agents in the target market.</p></section>' +
      '<section class="svc-group"><h3>Qualified introductions</h3><p>Arranging introductions and meetings between you and relevant businesses.</p></section>' +
      '<section class="svc-group"><h3>Partnership development</h3><p>Supporting you in building partnerships, from first contact toward agreement.</p></section>',
    body_fr:
      '<p>Nous réalisons des introductions qualifiées entre vous et les acheteurs, fournisseurs, distributeurs et partenaires adaptés à vos produits et objectifs. Ce service s’adresse aux entreprises en quête de contreparties fiables sur un nouveau marché. Après votre demande, nous précisons votre recherche et organisons des introductions pertinentes ; l’accord commercial reste entre vous et votre contrepartie.</p>' +
      '<section class="svc-group"><h3>Mise en relation acheteurs-fournisseurs</h3><p>Vous connecter à des acheteurs ou fournisseurs correspondant à vos produits, volumes et normes.</p></section>' +
      '<section class="svc-group"><h3>Identification de distributeurs</h3><p>Identifier et présélectionner distributeurs ou agents sur le marché cible.</p></section>' +
      '<section class="svc-group"><h3>Introductions qualifiées</h3><p>Organiser introductions et rencontres entre vous et les entreprises pertinentes.</p></section>' +
      '<section class="svc-group"><h3>Développement de partenariats</h3><p>Vous accompagner dans la construction de partenariats, du premier contact vers l’accord.</p></section>',
    sort_order: 4,
    is_published: true,
  },
  {
    slug: 'investment-diaspora-facilitation',
    icon_name: 'piggy-bank',
    title_en: 'Investment & Diaspora Facilitation',
    title_fr: 'Investissement et accompagnement de la diaspora',
    cover_image_url: media(
      '2025/04/financial-analyst-analyzes-business-people-investment-consultant-analyzing-company-financial-report-1.jpg',
    ),
    excerpt_en:
      'Opportunity identification and introductions for investors and diaspora entrepreneurs, with local coordination.',
    excerpt_fr:
      'Identification d’opportunités et introductions pour investisseurs et entrepreneurs de la diaspora, avec coordination locale.',
    body_en:
      '<p>We support investors and diaspora entrepreneurs with practical, concrete help — identifying opportunities that fit, making relevant introductions, and coordinating on the ground. This service is for investors and members of the diaspora looking at projects in Cameroon or the region. After an inquiry, we discuss your objectives and provide introductions and local coordination; we do not provide personalized financial or investment advice.</p>' +
      '<section class="svc-group"><h3>Opportunity identification</h3><p>Identifying opportunities that match your interests and profile.</p></section>' +
      '<section class="svc-group"><h3>Investor introductions</h3><p>Introducing investors to project owners, partners and opportunities.</p></section>' +
      '<section class="svc-group"><h3>Diaspora engagement</h3><p>Helping diaspora entrepreneurs engage with opportunities at home.</p></section>' +
      '<section class="svc-group"><h3>Local coordination</h3><p>Coordinating meetings, site visits and local contacts on the ground.</p></section>',
    body_fr:
      '<p>Nous accompagnons investisseurs et entrepreneurs de la diaspora de façon concrète — en identifiant des opportunités adaptées, en réalisant des introductions pertinentes et en coordonnant sur le terrain. Ce service s’adresse aux investisseurs et membres de la diaspora qui étudient des projets au Cameroun ou dans la région. Après votre demande, nous échangeons sur vos objectifs et fournissons introductions et coordination locale ; nous ne fournissons pas de conseil financier ou d’investissement personnalisé.</p>' +
      '<section class="svc-group"><h3>Identification d’opportunités</h3><p>Identifier des opportunités correspondant à vos intérêts et à votre profil.</p></section>' +
      '<section class="svc-group"><h3>Introductions d’investisseurs</h3><p>Présenter les investisseurs à des porteurs de projets, partenaires et opportunités.</p></section>' +
      '<section class="svc-group"><h3>Mobilisation de la diaspora</h3><p>Aider les entrepreneurs de la diaspora à saisir des opportunités dans leur pays.</p></section>' +
      '<section class="svc-group"><h3>Coordination locale</h3><p>Coordonner rencontres, visites de site et contacts locaux sur le terrain.</p></section>',
    sort_order: 5,
    is_published: true,
  },
  {
    slug: 'visa-global-mobility',
    icon_name: 'plane',
    title_en: 'Visa & Global Mobility Support',
    title_fr: 'Visa et mobilité internationale',
    cover_image_url: media('2025/04/visa-assistance-service.jpg'),
    excerpt_en:
      'Administrative support for visa applications and business travel coordination for professionals moving across borders.',
    excerpt_fr:
      'Appui administratif aux demandes de visa et coordination des voyages d’affaires pour les professionnels en déplacement.',
    body_en:
      '<p>We handle the practical, administrative side of moving people across borders — organising documents and coordinating travel — so professionals and teams can focus on the purpose of the trip. This service is for professionals and organizations arranging business travel. We provide administrative support only; we do not offer legal advice, and decisions rest solely with the relevant authorities.</p>' +
      '<section class="svc-group"><h3>Administrative support for visa applications</h3><p>Helping applicants prepare and organise visa documents and get ready for interviews. Decisions rest solely with the relevant authorities.</p></section>' +
      '<section class="svc-group"><h3>Business travel coordination</h3><p>Organising the practical arrangements for business trips.</p></section>' +
      '<section class="svc-group"><h3>Settling-in support</h3><p>Practical support for people arriving for work.</p></section>' +
      '<section class="svc-group"><h3>Mobility orientation</h3><p>Briefings to help travellers and new arrivals understand their destination.</p></section>',
    body_fr:
      '<p>Nous gérons le volet pratique et administratif du déplacement des personnes au-delà des frontières — organisation des documents et coordination du voyage — afin que professionnels et équipes se concentrent sur l’objet du déplacement. Ce service s’adresse aux professionnels et organisations qui organisent des voyages d’affaires. Nous fournissons un appui administratif uniquement ; nous ne donnons pas de conseil juridique, et les décisions relèvent exclusivement des autorités compétentes.</p>' +
      '<section class="svc-group"><h3>Appui administratif aux demandes de visa</h3><p>Aider les demandeurs à préparer et organiser leurs documents de visa et à se préparer aux entretiens. Les décisions relèvent exclusivement des autorités compétentes.</p></section>' +
      '<section class="svc-group"><h3>Coordination des voyages d’affaires</h3><p>Organiser les aspects pratiques des déplacements professionnels.</p></section>' +
      '<section class="svc-group"><h3>Accompagnement à l’installation</h3><p>Un appui concret pour les personnes qui arrivent pour le travail.</p></section>' +
      '<section class="svc-group"><h3>Orientation à la mobilité</h3><p>Des briefings pour aider voyageurs et nouveaux arrivants à comprendre leur destination.</p></section>',
    sort_order: 6,
    is_published: true,
  },
  {
    slug: 'trade-training-capacity-building',
    icon_name: 'graduation-cap',
    title_en: 'Trade Training & Capacity Building',
    title_fr: 'Formation commerciale et renforcement des capacités',
    cover_image_url: media('2026/03/ata-hero-ZLCgrvN0.jpg'),
    excerpt_en:
      'Export-readiness workshops and international business training — including the Africa Trade Accelerator (ATA).',
    excerpt_fr:
      'Ateliers de préparation à l’export et formations au commerce international — y compris l’Africa Trade Accelerator (ATA).',
    body_en:
      '<p>We build the skills businesses need to compete abroad — through practical, expert-led workshops and training, including our flagship Africa Trade Accelerator (ATA). This service is for SMEs and teams preparing to export or trade internationally. Workshops are delivered in person and bilingually; participants leave with a clear picture of what exporting requires and the next steps for their business.</p>' +
      '<section class="svc-group"><h3>Export-readiness workshops</h3><p>Practical, hands-on workshops on what businesses need to export successfully.</p></section>' +
      '<section class="svc-group"><h3>International business training</h3><p>Training on international trade and doing business across borders.</p></section>' +
      '<section class="svc-group"><h3>Africa Trade Accelerator</h3><p>ALA’s flagship program preparing African businesses to compete in international markets — <a href="/ata">learn more</a>.</p></section>',
    body_fr:
      '<p>Nous développons les compétences nécessaires pour être compétitif à l’étranger — via des ateliers et formations pratiques animés par des experts, y compris notre programme phare, l’Africa Trade Accelerator (ATA). Ce service s’adresse aux PME et équipes qui se préparent à exporter ou à commercer à l’international. Les ateliers sont dispensés en présentiel et de manière bilingue ; les participants repartent avec une vision claire des exigences de l’export et des prochaines étapes.</p>' +
      '<section class="svc-group"><h3>Ateliers de préparation à l’export</h3><p>Des ateliers pratiques sur ce dont les entreprises ont besoin pour exporter avec succès.</p></section>' +
      '<section class="svc-group"><h3>Formation au commerce international</h3><p>Des formations sur le commerce international et les affaires transfrontalières.</p></section>' +
      '<section class="svc-group"><h3>Africa Trade Accelerator</h3><p>Le programme phare d’ALA qui prépare les entreprises africaines à être compétitives à l’international — <a href="/ata">en savoir plus</a>.</p></section>',
    sort_order: 7,
    is_published: true,
  },
];

// Homepage "how we work" steps (audit: Define the brief / Build the plan /
// Deliver and report).
export const methodologyPillars = [
  {
    title_en: 'Define the brief',
    title_fr: 'Définir le brief',
    description_en:
      'We start by understanding your goals, audience and constraints, and agree exactly what success looks like.',
    description_fr:
      'Nous commençons par comprendre vos objectifs, votre audience et vos contraintes, et définissons précisément ce qu’est la réussite.',
    sort_order: 0,
  },
  {
    title_en: 'Build the plan',
    title_fr: 'Construire le plan',
    description_en:
      'We design a practical plan — scope, timeline, budget and the people involved — and confirm it with you before we start.',
    description_fr:
      'Nous élaborons un plan concret — périmètre, calendrier, budget et intervenants — que nous validons avec vous avant de démarrer.',
    sort_order: 1,
  },
  {
    title_en: 'Deliver and report',
    title_fr: 'Livrer et rendre compte',
    description_en:
      'We execute, keep you updated throughout, and report on what was delivered against the brief.',
    description_fr:
      'Nous exécutons, vous tenons informé tout au long, et rendons compte de ce qui a été livré par rapport au brief.',
    sort_order: 2,
  },
];

// Unverified statistics removed per the audit. Re-add verified numbers (with a
// known methodology) from the admin Statistics module when available.
export const statistics: {
  label_en: string;
  label_fr: string;
  value: number;
  suffix: string;
  sort_order: number;
}[] = [];

export const faqs = [
  {
    question_en: 'Where is ALA based?',
    question_fr: 'Où ALA est-elle basée ?',
    answer_en:
      'We are based in Douala, Cameroon, and work bilingually in English and French. While Cameroon is our home base, we support clients across the region and internationally — with a particular focus on links to the United States.',
    answer_fr:
      'Nous sommes basés à Douala, au Cameroun, et travaillons de manière bilingue en anglais et en français. Le Cameroun est notre base, mais nous accompagnons des clients dans la région et à l’international — avec un accent particulier sur les liens avec les États-Unis.',
    sort_order: 0,
    is_published: true,
  },
  {
    question_en: 'Do you work remotely?',
    question_fr: 'Travaillez-vous à distance ?',
    answer_en:
      'Yes. We combine on-the-ground delivery in Cameroon with remote coordination, so we can support clients wherever they are located.',
    answer_fr:
      'Oui. Nous combinons une présence sur le terrain au Cameroun avec une coordination à distance, afin d’accompagner nos clients où qu’ils se trouvent.',
    sort_order: 1,
    is_published: true,
  },
  {
    question_en: 'What happens after I send an inquiry?',
    question_fr: 'Que se passe-t-il après l’envoi de ma demande ?',
    answer_en:
      'Your inquiry reaches our team at contacts@alachoice.com and you receive an automatic acknowledgement. We then review it and reply to discuss your project and the next steps.',
    answer_fr:
      'Votre demande parvient à notre équipe (contacts@alachoice.com) et vous recevez un accusé de réception automatique. Nous l’examinons ensuite et vous répondons pour discuter de votre projet et des prochaines étapes.',
    sort_order: 2,
    is_published: true,
  },
];

export const teamMembers = [
  {
    full_name: 'ALA Leadership',
    role_en: 'Leadership',
    role_fr: 'Direction',
    bio_en:
      'Placeholder profile — replace with the real leadership name(s), title(s), photo and LinkedIn from the admin Team module.',
    bio_fr:
      'Profil provisoire — remplacez par les nom(s), titre(s), photo et LinkedIn réels depuis le module Équipe de l’administration.',
    photo_url: null,
    linkedin_url: null,
    sort_order: 0,
    is_published: true,
  },
];

export const timelineEntries = [
  {
    year: '2024',
    title_en: 'Founded',
    title_fr: 'Création',
    description_en:
      'American Liaison in Africa is established in Douala as a bilingual business services and advisory firm.',
    description_fr:
      'American Liaison in Africa est créée à Douala comme agence bilingue de services et de conseil aux entreprises.',
    sort_order: 0,
  },
  {
    year: '2024',
    title_en: 'Africa Trade Accelerator',
    title_fr: 'Africa Trade Accelerator',
    description_en:
      'The Africa Trade Accelerator initiative is launched to give export-oriented African companies structured access to international markets.',
    description_fr:
      'L’initiative Africa Trade Accelerator est lancée pour offrir aux entreprises africaines exportatrices un accès structuré aux marchés internationaux.',
    sort_order: 1,
  },
  {
    year: '2026',
    title_en: 'ATA — Douala edition',
    title_fr: 'ATA — édition de Douala',
    description_en:
      'The Africa Trade Accelerator runs its Douala edition, supporting SMEs on export readiness and market access.',
    description_fr:
      'L’Africa Trade Accelerator organise son édition de Douala, accompagnant des PME sur la préparation à l’export et l’accès au marché.',
    sort_order: 2,
  },
];

export const pages = [
  {
    slug: 'about',
    title_en: 'A bilingual business services firm in Douala',
    title_fr: 'Une agence bilingue de services aux entreprises à Douala',
    seo_title: 'About ALA',
    seo_description:
      'Founded in 2024, American Liaison in Africa is a bilingual business services and advisory firm based in Douala, Cameroon.',
    hero_image_url: media('2025/04/Africa.jpg'),
    is_published: true,
    body_en:
      '<p>Founded in 2024, American Liaison in Africa (ALA) is a bilingual business services and advisory firm based in Douala, Cameroon. We help businesses and institutions deliver corporate and institutional events, communicate with stakeholders, enter new markets, prepare for international trade, and build business partnerships. We also support investors and diaspora entrepreneurs, coordinate visa and mobility logistics, and deliver trade training, including through the Africa Trade Accelerator (ATA) — across Cameroon and international markets.</p>' +
      '<h2>Our Mission</h2><p>To deliver tailored business services and advisory solutions that drive sustainable success for our clients — across events, communications, trade, market entry, investment, mobility and training.</p>' +
      '<h2>Our Vision</h2><p>To be the trusted bridge between Cameroonian and international markets — helping businesses, brands and institutions grow through practical, bilingual delivery.</p>',
    body_fr:
      '<p>Fondée en 2024, American Liaison in Africa (ALA) est une agence bilingue de services et de conseil aux entreprises basée à Douala, au Cameroun. Nous aidons entreprises et institutions à organiser des événements corporate et institutionnels, à communiquer avec leurs parties prenantes, à aborder de nouveaux marchés, à se préparer au commerce international et à nouer des partenariats d’affaires. Nous accompagnons aussi les investisseurs et entrepreneurs de la diaspora, coordonnons la logistique visa et mobilité, et proposons des formations au commerce, notamment via l’Africa Trade Accelerator (ATA) — au Cameroun comme à l’international.</p>' +
      '<h2>Notre mission</h2><p>Offrir des services aux entreprises et des solutions de conseil sur mesure qui favorisent une réussite durable — en événementiel, communication, commerce, entrée de marché, investissement, mobilité et formation.</p>' +
      '<h2>Notre vision</h2><p>Être le pont de confiance entre le marché camerounais et les marchés internationaux — en aidant entreprises, marques et institutions à croître grâce à une exécution concrète et bilingue.</p>',
  },
  {
    slug: 'ata',
    title_en: 'Africa Trade Accelerator',
    title_fr: 'Africa Trade Accelerator',
    seo_title: 'Africa Trade Accelerator — Export Readiness in Cameroon',
    seo_description:
      'ALA’s flagship program helping export-oriented African companies gain structured access to international markets, particularly the United States.',
    // Authentic ATA Douala 2026 event photo, served as a static site asset.
    hero_image_url: '/images/ata-douala-2026.jpg',
    is_published: true,
    body_en:
      '<p>The Africa Trade Accelerator (ATA) is ALA’s flagship program supporting export-oriented African companies — especially in the agri-food sector — to gain structured access to international markets, particularly the United States.</p>' +
      '<p><strong>Who it is for:</strong> SMEs that are producing or close to export-ready and want a clear path to international buyers. <strong>What you get:</strong> a structured program across readiness, market access, logistics and digital trade, delivered bilingually.</p>' +
      `<section class="svc-group"><img src="${media('2025/04/ImportExport2.jpeg')}" alt="Export readiness workshop" /><h3>Export Readiness</h3><p>Guidance on the U.S. requirements that apply to your product (including FDA/USDA where relevant), packaging, labeling, certifications, and structuring products for distribution.</p></section>` +
      `<section class="svc-group"><img src="${media('2025/04/US-AFRICA.webp')}" alt="Market access and buyer connections" /><h3>Market Access</h3><p>Connections with international buyers, strategies for entering U.S. markets, and participation in trade fairs and missions.</p></section>` +
      `<section class="svc-group"><img src="${media('2026/03/ata-pillar3-cmmXPuZk.jpg')}" alt="Logistics and financing" /><h3>Logistics &amp; Financing</h3><p>International supply chains, transportation, storage, Incoterms, and access to financing through banks and investors.</p></section>` +
      `<section class="svc-group"><img src="${media('2026/03/ata-pillar4-xplCdMh0.jpg')}" alt="E-commerce and digital trade" /><h3>E-commerce &amp; Digital Trade</h3><p>Using digital platforms for international sales, reducing intermediaries, and enabling direct access to consumers and distributors.</p></section>` +
      '<h2>Recent &amp; upcoming editions</h2><p>The ATA ran its Douala edition in 2026, supporting SMEs on export readiness and market access. Planned 2027 editions are tentatively set for <strong>Douala, Yaoundé and Buea</strong> — dates to be confirmed.</p>' +
      '<p><strong>Register your interest in the program, or talk to us about sponsorship.</strong></p>',
    body_fr:
      '<p>L’Africa Trade Accelerator (ATA) est le programme phare d’ALA qui soutient les entreprises africaines exportatrices — notamment du secteur agroalimentaire — pour accéder de manière structurée aux marchés internationaux, en particulier aux États-Unis.</p>' +
      '<p><strong>Pour qui :</strong> les PME qui produisent ou sont presque prêtes à l’export et veulent un chemin clair vers des acheteurs internationaux. <strong>Ce que vous obtenez :</strong> un programme structuré couvrant préparation, accès au marché, logistique et commerce digital, dispensé de manière bilingue.</p>' +
      `<section class="svc-group"><img src="${media('2025/04/ImportExport2.jpeg')}" alt="Atelier de préparation à l’export" /><h3>Préparation à l’export</h3><p>Des conseils sur les exigences américaines applicables à votre produit (y compris FDA/USDA le cas échéant), emballage, étiquetage, certifications et structuration des produits pour la distribution.</p></section>` +
      `<section class="svc-group"><img src="${media('2025/04/US-AFRICA.webp')}" alt="Accès au marché et acheteurs" /><h3>Accès au marché</h3><p>Mises en relation avec des acheteurs internationaux, stratégies d’entrée sur le marché américain et participation à des salons et missions commerciales.</p></section>` +
      `<section class="svc-group"><img src="${media('2026/03/ata-pillar3-cmmXPuZk.jpg')}" alt="Logistique et financement" /><h3>Logistique et financement</h3><p>Chaînes d’approvisionnement internationales, transport, stockage, Incoterms et accès au financement via banques et investisseurs.</p></section>` +
      `<section class="svc-group"><img src="${media('2026/03/ata-pillar4-xplCdMh0.jpg')}" alt="E-commerce et commerce digital" /><h3>E-commerce et commerce digital</h3><p>Utiliser les plateformes numériques pour la vente internationale, réduire les intermédiaires et permettre un accès direct aux consommateurs et distributeurs.</p></section>` +
      '<h2>Éditions récentes et à venir</h2><p>L’ATA a tenu son édition de Douala en 2026, accompagnant des PME sur la préparation à l’export et l’accès au marché. Les éditions 2027 prévues sont provisoirement fixées à <strong>Douala, Yaoundé et Buea</strong> — dates à confirmer.</p>' +
      '<p><strong>Manifestez votre intérêt pour le programme, ou parlons de parrainage.</strong></p>',
  },
];

// External events ALA attends/leads delegations to. Dates/locations corrected to
// the organizers' official listings; ALA's role is stated separately and the old
// on-site registration links retired (registration is handled by the organizer).
export const events = [
  {
    slug: 'us-africa-business-summit-2026',
    title_en: 'U.S.–Africa Business Summit 2026',
    title_fr: 'Sommet d’affaires États-Unis–Afrique 2026',
    description_en:
      'ALA leads a business delegation to the U.S.–Africa Business Summit. ALA is a delegation partner, not the organizer — the summit is organized by the Corporate Council on Africa (CCA).',
    description_fr:
      'ALA conduit une délégation d’affaires au Sommet d’affaires États-Unis–Afrique. ALA est partenaire de délégation, et non l’organisateur — le sommet est organisé par le Corporate Council on Africa (CCA).',
    body_en:
      '<p>The U.S.–Africa Business Summit brings together business leaders, investors and institutions from across the Atlantic. ALA leads a delegation so members can engage directly with buyers, investors and decision-makers.</p><p><strong>Organizer:</strong> Corporate Council on Africa (CCA). Registration is handled by the organizer — contact ALA if you would like to join the ALA delegation.</p>',
    body_fr:
      '<p>Le Sommet d’affaires États-Unis–Afrique réunit dirigeants, investisseurs et institutions des deux côtés de l’Atlantique. ALA conduit une délégation pour permettre à ses membres d’échanger directement avec acheteurs, investisseurs et décideurs.</p><p><strong>Organisateur :</strong> Corporate Council on Africa (CCA). L’inscription est gérée par l’organisateur — contactez ALA pour rejoindre la délégation ALA.</p>',
    poster_url: media('2025/04/US-AFRICA.webp'),
    start_date: '2026-12-06T09:00:00Z',
    end_date: '2026-12-09T17:00:00Z',
    location: 'Mauritius',
    registration_url: null,
    status: 'upcoming' as const,
    is_featured: true,
    is_published: true,
  },
  {
    slug: 'africa-ceo-forum-2026',
    title_en: 'Africa CEO Forum 2026',
    title_fr: 'Africa CEO Forum 2026',
    description_en:
      'ALA led a corporate delegation to the Africa CEO Forum. ALA is a delegation partner, not the organizer — the forum is organized by the AFRICA CEO FORUM.',
    description_fr:
      'ALA a conduit une délégation d’entreprises à l’Africa CEO Forum. ALA est partenaire de délégation, et non l’organisateur — le forum est organisé par l’AFRICA CEO FORUM.',
    body_en:
      '<p>The Africa CEO Forum is one of the continent’s most influential gatherings of business leaders, investors and policymakers. ALA led a delegation giving members direct access to decision-makers.</p><p><strong>Organizer:</strong> AFRICA CEO FORUM. Registration is handled by the organizer.</p>',
    body_fr:
      '<p>L’Africa CEO Forum est l’un des rassemblements les plus influents du continent pour dirigeants, investisseurs et décideurs. ALA a conduit une délégation offrant à ses membres un accès direct aux décideurs.</p><p><strong>Organisateur :</strong> AFRICA CEO FORUM. L’inscription est gérée par l’organisateur.</p>',
    poster_url: media('2025/04/Blue-Modern-Business-Conference-Promotion-Newsletter-3.jpg'),
    start_date: '2026-05-14T09:00:00Z',
    end_date: '2026-05-15T17:00:00Z',
    location: 'Kigali, Rwanda',
    registration_url: null,
    status: 'past' as const,
    is_featured: false,
    is_published: true,
  },
];
