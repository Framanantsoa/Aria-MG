import { ref, computed, watch, onMounted } from 'vue';

const PROJECTS_API_URL = 'https://www.aria-mg.com/api/projects';
export const PROJECTS_PER_PAGE = 9;

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandomCompletedProjects(completedList, previousIds = []) {
  if (completedList.length <= 3) {
    return shuffleArray(completedList);
  }

  let candidate = shuffleArray(completedList).slice(0, 3);
  let attempts = 0;

  while (
    attempts < 5 &&
    candidate.map((p) => p.id).join(',') === previousIds.join(',')
  ) {
    candidate = shuffleArray(completedList).slice(0, 3);
    attempts++;
  }

  return candidate;
}

export function useProjects({ pageSize = PROJECTS_PER_PAGE, initialPage = 1 } = {}) {
  const allProjects = ref([]);
  const currentPage = ref(initialPage);
  const loading = ref(true);
  const error = ref(null);

  async function fetchProjects() {
    loading.value = true;
    error.value = null;

    try {
      const response = await fetch(PROJECTS_API_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const list = Array.isArray(data.items) ? data.items : [];
      allProjects.value = list.filter((p) => p.published !== false);
    } catch (err) {
      error.value = err?.message || 'Erreur réseau';
    } finally {
      loading.value = false;
    }
  }

  const totalItems = computed(() => allProjects.value.length);

  const totalPages = computed(() =>
    Math.max(1, Math.ceil(totalItems.value / pageSize))
  );

  // Sécurise currentPage si le nombre total de pages diminue après rechargement
  watch(totalPages, (maxPage) => {
    if (currentPage.value > maxPage) {
      currentPage.value = maxPage;
    }
  });

  const paginatedProjects = computed(() => {
    const start = (currentPage.value - 1) * pageSize;
    return allProjects.value.slice(start, start + pageSize);
  });

  // Utile pour la section "Selected projects" sur la page d'accueil
  const featuredCompletedProjects = computed(() => {
    const completed = allProjects.value.filter((p) => p.status === 'COMPLETED');
    return pickRandomCompletedProjects(completed);
  });

  function goToPage(page) {
    const target = Math.min(Math.max(1, page), totalPages.value);
    currentPage.value = target;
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
    fetchProjects();
  });

  return {
    allProjects,
    paginatedProjects,
    featuredCompletedProjects,
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    loading,
    error,
    fetchProjects,
    goToPage,
    nextPage,
    prevPage,
  };
}
