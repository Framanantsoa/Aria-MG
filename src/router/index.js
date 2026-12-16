import { createRouter, createWebHistory } from 'vue-router';
import { routes } from './routes.js';
import i18n from '../i18n/index.js';
import { useHead } from '@unhead/vue';

const SITE_NAME = 'ARIA';
const DEFAULT_DESCRIPTION =
  'Agence digitale ARIA à Madagascar : développement web et mobile, branding, marketing digital et solutions IA.';

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0, behavior: 'instant' };
  },
});

let pageHead = null;

function buildHeadPatch(route) {
  const resolvedTitle = route.meta?.titleKey
    ? i18n.global.t(route.meta.titleKey)
    : route.meta?.title || SITE_NAME;

  const fullTitle = route.path === '/' && !route.meta?.titleKey
    ? SITE_NAME
    : `${SITE_NAME} — ${resolvedTitle}`;

  const description = route.meta?.description || DEFAULT_DESCRIPTION;
  const canonicalUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${route.fullPath}` : undefined;

  return {
    title: fullTitle,
    meta: [
      { key: 'description', name: 'description', content: description },
      { key: 'og:site_name', property: 'og:site_name', content: SITE_NAME },
      { key: 'og:type', property: 'og:type', content: 'website' },
      { key: 'og:title', property: 'og:title', content: fullTitle },
      { key: 'og:description', property: 'og:description', content: description },
      ...(canonicalUrl ? [{ key: 'og:url', property: 'og:url', content: canonicalUrl }] : []),
    ],
    link: canonicalUrl ? [{ key: 'canonical', rel: 'canonical', href: canonicalUrl }] : [],
  };
}

export function initRouterSeo(app) {
  app.runWithContext(() => {
    pageHead = useHead(buildHeadPatch(router.currentRoute.value));
  });

  router.afterEach((to) => {
    pageHead?.patch(buildHeadPatch(to));
  });
}

export function syncCurrentRouteSeo() {
  pageHead?.patch(buildHeadPatch(router.currentRoute.value));
}

export default router;
