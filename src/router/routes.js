import HomeView from '../pages/HomeView.vue';
import SolutionsView from '../pages/SolutionView.vue';
import PlaceholderView from '../pages/PlaceholderView.vue';
import AboutView from '../pages/AboutView.vue';
import ContactView from '../pages/ContactView.vue';
import FaqView from '../pages/FaqView.vue';
import TermsView from '../pages/TermsView.vue';
import PrivacyView from '../pages/PrivacyView.vue';
import LegalNoticeView from '../pages/LegalNoticeView.vue';
import ProjectsView from '../pages/ProjectsView.vue';
import ProjectDetailView from '../pages/ProjectDetailView.vue';
import QuoteRequestView from '../pages/QuoteRequestView.vue';

export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      titleKey: 'nav.home',
      description:
        'Agence digitale ARIA à Madagascar : développement web et mobile, branding, marketing digital et solutions IA.',
    },
  },
  {
    path: '/solutions',
    name: 'solutions',
    component: SolutionsView,
    meta: {
      titleKey: 'nav.solution',
      description:
        'Découvrez les solutions digitales d’ARIA : sites web, plateformes métiers, automatisation et intelligence artificielle.',
    },
  },
  {
    path: '/realisations',
    name: 'projects',
    component: ProjectsView,
    meta: {
        titleKey: 'nav.realisations',
        description:
        'Découvrez les réalisations de l’agence digitale ARIA : sites web, applications, identités visuelles et solutions sur mesure.',
    },
  },
  {
    path: '/realisations/:slug',
    name: 'project-detail',
    component: ProjectDetailView,
      meta: {
      titleKey: 'projectDetail.fallbackTitle',
      descriptionKey: 'projectsPage.pageDesc',
      breadcrumbKey: 'projectDetail.fallbackTitle',
      requiresSlug: true,
    },
  },
  {
    path: '/a-propos',
    name: 'about',
    component: AboutView,
    meta: {
      titleKey: 'nav.about',
      description:
        'À propos d’ARIA : notre équipe, notre vision et notre accompagnement digital à Madagascar.',
    },
  },
  {
    path: '/contacts',
    name: 'contacts',
    component: ContactView,
    meta: {
      titleKey: 'contact.pageTitle',
      description:
        'Contactez l’agence digitale ARIA : coordonnées directes, WhatsApp et formulaire pour discuter de votre projet.',
    },
  },
  {
    path: '/faq',
    name: 'faq',
    component: FaqView,
    meta: {
      titleKey: 'nav.faq',
      description:
        'Questions fréquentes sur les prestations, délais, tarifs et méthodes de travail d’ARIA.',
    },
  },
  {
    path: '/mentions-legales',
    name: 'legal-notices',
    component: LegalNoticeView,
    meta: {
        titleKey: 'legal.notices',
        description:
        'Mentions légales de l’agence digitale ARIA : éditeur du site, hébergement et informations réglementaires.',
    },
  },
  {
    path: '/confidentialite',
    name: 'privacy-policy',
    component: PrivacyView,
    meta: {
        titleKey: 'legal.privacy',
        description:
        'Politique de confidentialité d’ARIA : collecte, utilisation et protection de vos données personnelles.',
    },
  },
  {
    path: '/conditions-generales',
    name: 'terms-and-conditions',
    component: TermsView,
    meta: {
        titleKey: 'legal.terms',
        description:
        'Conditions générales d’utilisation et de prestations de services de l’agence digitale ARIA.',
    },
  },
  {
    path: '/devis',
    name: 'quote-request',
    component: QuoteRequestView,
    meta: {
      titleKey: 'quote.title',
      descriptionKey: 'quote.description',
      breadcrumbKey: 'nav.quote',
    },
  }
];
