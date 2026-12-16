import { ref, computed, watch, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import { useProjectsStore } from '../stores/projects';
import { getEnvNumber } from '../utils/env';

export const PROJECTS_PER_PAGE = getEnvNumber('VITE_PROJECTS_PER_PAGE', 9, { min: 1 });

export function useProjects({
  pageSize = PROJECTS_PER_PAGE,
  initialPage = 1,
  immediate = true,
} = {}) {
  const { locale } = useI18n();
  const store = useProjectsStore();
  const { loading, translatingDescriptions, error } = storeToRefs(store);

  const currentPage = ref(initialPage);

  const localizedAllProjects = computed(() =>
    store.getLocalizedProjects(locale.value)
  );

  const featuredCompletedProjects = computed(() =>
    store.getFeaturedCompletedProjects(locale.value)
  );

  const totalItems = computed(() => localizedAllProjects.value.length);

  const totalPages = computed(() =>
    Math.max(1, Math.ceil(totalItems.value / pageSize))
  );

  watch(totalPages, (maxPage) => {
    if (currentPage.value > maxPage) {
      currentPage.value = maxPage;
    }
  });

  watch(locale, (nextLocale) => {
    if (nextLocale === 'en') {
      store.ensureEnglishDescriptions();
    }
  });

  const paginatedProjects = computed(() => {
    const start = (currentPage.value - 1) * pageSize;
    return localizedAllProjects.value.slice(start, start + pageSize);
  });

  function goToPage(page) {
    currentPage.value = Math.min(Math.max(1, page), totalPages.value);
  }

  function nextPage() {
    if (currentPage.value < totalPages.value) {
      currentPage.value += 1;
    }
  }

  function prevPage() {
    if (currentPage.value > 1) {
      currentPage.value -= 1;
    }
  }

  onMounted(() => {
    if (immediate) {
      store.fetchProjects({ locale: locale.value });
    }
  });

  return {
    allProjects: localizedAllProjects,
    paginatedProjects,
    featuredCompletedProjects,
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    loading,
    translatingDescriptions,
    error,
    fetchProjects: (options = {}) =>
      store.fetchProjects({ locale: locale.value, ...options }),
    refreshFeaturedProjects: store.refreshFeaturedProjects,
    goToPage,
    nextPage,
    prevPage,
  };
}
