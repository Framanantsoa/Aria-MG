import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { translateFrToEn } from '../utils/translate';
import { getApiBaseUrl, getEnvNumber } from '../utils/env';

const API_BASE_URL = getApiBaseUrl();
const PROJECTS_API_URL = `${API_BASE_URL}/projects`;
const CACHE_TTL_MINUTES = getEnvNumber('VITE_CACHE_TTL_MINUTES', 15, { min: 0.1 });
const CACHE_TTL_MS = CACHE_TTL_MINUTES * 60 * 1000;   // Default 15min

const TRANSLATIONS_STORAGE_KEY = 'aria_projects_en_v2';

const STRING_DETAIL_FIELDS = [
  'fullDescription',
  'objective',
  'duration',
  'caseStudyExcerpt',
  'caseStudyChallenge',
  'caseStudyApproach',
];

const ARRAY_DETAIL_FIELDS = [
  'goals',
  'solutions',
  'caseStudyResults',
  'caseStudyServices',
];

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandomCompletedIds(completedList, previousIds = []) {
  if (completedList.length <= 3) {
    return shuffleArray(completedList).map((p) => p.id);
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

  return candidate.map((p) => p.id);
}

function loadPersistedTranslations() {
  try {
    const raw = localStorage.getItem(TRANSLATIONS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function savePersistedTranslations(cache) {
  try {
    localStorage.setItem(TRANSLATIONS_STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota errors
  }
}

async function mapWithConcurrency(list, limit, mapper) {
  const results = new Array(list.length);
  let index = 0;

  async function worker() {
    while (index < list.length) {
      const current = index++;
      results[current] = await mapper(list[current], current);
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, list.length) },
    () => worker()
  );
  await Promise.all(workers);
  return results;
}

/**
 * Translates an array of strings in a single request using a delimiter,
 * falling back to individual calls if the line count shifts.
 */
async function translateStringArray(items) {
  if (!Array.isArray(items) || !items.length) {
    return { items: [], ok: true };
  }

  const DELIMITER = '\n|||\n';
  const joined = items.join(DELIMITER);
  const batchRes = await translateFrToEn(joined);

  if (batchRes?.ok && batchRes.text) {
    const split = batchRes.text
      .split(/\s*\|\|\|\s*/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (split.length === items.length) {
      return { items: split, ok: true };
    }
  }

  // Fallback: translate items individually if delimiter count didn't match
  const results = await mapWithConcurrency(items, 2, (entry) =>
    translateFrToEn(entry)
  );
  const allOk = results.every((r) => r?.ok && r.text);
  return {
    items: results.map((r, i) => (r?.ok && r.text ? r.text : items[i])),
    ok: allOk,
  };
}

export const useProjectsStore = defineStore('projects', () => {
  const allProjects = ref([]);
  const featuredIds = ref([]);
  const loading = ref(false);
  const translatingDescriptions = ref(false);
  const error = ref(null);
  const lastFetchedAt = ref(0);

  /**
   * Cache keyed by `${id}:${updatedAt}` ->
   * {
   *   description?: string,
   *   fullTranslated?: boolean,
   *   fullDescription?: string,
   *   objective?: string,
   *   duration?: string,
   *   caseStudyExcerpt?: string,
   *   caseStudyChallenge?: string,
   *   caseStudyApproach?: string,
   *   goals?: string[],
   *   solutions?: string[],
   *   caseStudyResults?: string[],
   *   caseStudyServices?: string[],
   * }
   */
  const enTranslations = ref(loadPersistedTranslations());

  // Cold-start fallback map (only used if user lands directly on /realisations/:slug)
  const detailsBySlug = ref({});
  const detailLoadingBySlug = ref({});
  const detailTranslatingBySlug = ref({});
  const detailErrorBySlug = ref({});

  let listInflightPromise = null;
  let cardDescInflightPromise = null;
  const fullProjectInflightPromises = new Map();
  const detailInflightPromises = new Map();

  const hasProjects = computed(() => allProjects.value.length > 0);

  const completedProjects = computed(() =>
    allProjects.value.filter((p) => p.status === 'COMPLETED')
  );

  function getCacheKey(project) {
    return `${project.id}:${project.updatedAt || ''}`;
  }

  function applyProjectTranslations(project, locale = 'fr') {
    if (!project || locale !== 'en') return project;
    const cached = enTranslations.value[getCacheKey(project)];
    if (!cached) return project;

    const { fullTranslated: _ignored, ...translatedFields } = cached;
    return {
      ...project,
      ...translatedFields,
    };
  }

  function getLocalizedProjects(locale = 'fr') {
    return allProjects.value.map((p) => applyProjectTranslations(p, locale));
  }

  function getFeaturedCompletedProjects(locale = 'fr') {
    const completed = completedProjects.value;
    const byId = new Map(completed.map((p) => [p.id, p]));
    const picked = featuredIds.value.map((id) => byId.get(id)).filter(Boolean);
    const list = picked.length ? picked : completed.slice(0, 3);
    return list.map((p) => applyProjectTranslations(p, locale));
  }

  function refreshFeaturedProjects() {
    featuredIds.value = pickRandomCompletedIds(
      completedProjects.value,
      featuredIds.value
    );
  }

  /**
   * 1. Fast card translation: translates only `description` across the list
   */
  async function ensureEnglishDescriptions(targetProjects = allProjects.value) {
    if (!targetProjects.length) return;
    if (cardDescInflightPromise) return cardDescInflightPromise;

    const needingDescription = targetProjects.filter((project) => {
      if (!project?.description) return false;
      return !enTranslations.value[getCacheKey(project)]?.description;
    });

    if (!needingDescription.length) return;

    translatingDescriptions.value = true;

    cardDescInflightPromise = (async () => {
      try {
        const entries = await mapWithConcurrency(
          needingDescription,
          3,
          async (project) => {
            const key = getCacheKey(project);
            const res = await translateFrToEn(project.description);
            if (!res?.ok || !res.text) return null;
            return [
              key,
              {
                ...(enTranslations.value[key] || {}),
                description: res.text,
              },
            ];
          }
        );

        const valid = entries.filter(Boolean);
        if (valid.length) {
          const nextCache = {
            ...enTranslations.value,
            ...Object.fromEntries(valid),
          };
          enTranslations.value = nextCache;
          savePersistedTranslations(nextCache);
        }
      } finally {
        translatingDescriptions.value = false;
        cardDescInflightPromise = null;
      }
    })();

    return cardDescInflightPromise;
  }

  /**
   * 2. Full project translation for detail page: translates description + all case-study fields
   */
  async function ensureFullProjectTranslation(project) {
    if (!project) return;
    const key = getCacheKey(project);

    if (enTranslations.value[key]?.fullTranslated) {
      return;
    }

    if (fullProjectInflightPromises.has(key)) {
      return fullProjectInflightPromises.get(key);
    }

    if (project.slug) {
      detailTranslatingBySlug.value[project.slug] = true;
    }

    const promise = (async () => {
      try {
        const existing = enTranslations.value[key] || {};
        const nextFields = { ...existing };
        let allSucceeded = true;

        // Translate description if not already translated
        if (project.description && !nextFields.description) {
          const descRes = await translateFrToEn(project.description);
          if (descRes?.ok && descRes.text) {
            nextFields.description = descRes.text;
          } else {
            allSucceeded = false;
          }
        }

        // Translate scalar detail strings with concurrency limit 3
        await mapWithConcurrency(STRING_DETAIL_FIELDS, 3, async (field) => {
          const value = project[field];
          if (!value || typeof value !== 'string') return;
          if (nextFields[field]) return;

          const res = await translateFrToEn(value);
          if (res?.ok && res.text) {
            nextFields[field] = res.text;
          } else {
            allSucceeded = false;
          }
        });

        // Translate array fields in batched requests
        await mapWithConcurrency(ARRAY_DETAIL_FIELDS, 2, async (field) => {
          const list = project[field];
          if (!Array.isArray(list) || !list.length) return;
          if (Array.isArray(nextFields[field]) && nextFields[field].length === list.length) {
            return;
          }

          const res = await translateStringArray(list);
          if (res.ok) {
            nextFields[field] = res.items;
          } else {
            allSucceeded = false;
          }
        });

        if (allSucceeded) {
          nextFields.fullTranslated = true;
        }

        const nextCache = {
          ...enTranslations.value,
          [key]: nextFields,
        };
        enTranslations.value = nextCache;
        savePersistedTranslations(nextCache);
      } finally {
        if (project.slug) {
          detailTranslatingBySlug.value[project.slug] = false;
        }
        fullProjectInflightPromises.delete(key);
      }
    })();

    fullProjectInflightPromises.set(key, promise);
    return promise;
  }

  async function fetchProjects({ force = false, locale = 'fr' } = {}) {
    const isFresh =
      hasProjects.value &&
      !error.value &&
      Date.now() - lastFetchedAt.value < CACHE_TTL_MS;

    if (isFresh && !force) {
      if (locale === 'en') {
        await ensureEnglishDescriptions();
      }
      return allProjects.value;
    }

    if (listInflightPromise && !force) {
      return listInflightPromise;
    }

    if (!hasProjects.value || force) {
      loading.value = true;
    }
    error.value = null;

    listInflightPromise = (async () => {
      try {
        const response = await fetch(PROJECTS_API_URL);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        const list = Array.isArray(data.items) ? data.items : [];
        const published = list
          .filter((p) => p.published !== false)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

        allProjects.value = published;
        lastFetchedAt.value = Date.now();

        if (!featuredIds.value.length || force) {
          refreshFeaturedProjects();
        }

        if (locale === 'en') {
          await ensureEnglishDescriptions();
        }

        return allProjects.value;
      } catch (err) {
        error.value = err?.message || 'Erreur réseau';
        return allProjects.value;
      } finally {
        loading.value = false;
        listInflightPromise = null;
      }
    })();

    return listInflightPromise;
  }

  function findRawProjectBySlug(slug) {
    if (!slug) return null;
    return (
      allProjects.value.find((p) => p.slug === slug) ??
      detailsBySlug.value[slug] ??
      null
    );
  }

  function getProjectBySlug(slug, locale = 'fr') {
    const raw = findRawProjectBySlug(slug);
    return applyProjectTranslations(raw, locale);
  }

  async function fetchProjectBySlug(slug, { force = false } = {}) {
    if (!slug) return null;

    const existing = findRawProjectBySlug(slug);
    if (existing && !force) {
      return existing;
    }

    if (detailInflightPromises.has(slug) && !force) {
      return detailInflightPromises.get(slug);
    }

    detailLoadingBySlug.value[slug] = true;
    detailErrorBySlug.value[slug] = null;

    const promise = (async () => {
      try {
        const response = await fetch(
          `${PROJECTS_API_URL}/${encodeURIComponent(slug)}`
        );
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload = await response.json();
        const project = payload?.item ?? payload?.project ?? payload;

        detailsBySlug.value[slug] = project;
        return project;
      } catch (err) {
        detailErrorBySlug.value[slug] = err?.message || 'Erreur réseau';
        return findRawProjectBySlug(slug);
      } finally {
        detailLoadingBySlug.value[slug] = false;
        detailInflightPromises.delete(slug);
      }
    })();

    detailInflightPromises.set(slug, promise);
    return promise;
  }

  /**
   * Cache-first loader for /realisations/:slug:
   * - Uses already-loaded `allProjects` with 0 network requests when available.
   * - Only calls `/api/projects/:slug` on cold direct URL visits.
   * - Translates all detail fields when `locale === 'en'`.
   */
  async function ensureProjectBySlug(slug, { locale = 'fr', force = false } = {}) {
    if (!slug) return null;

    let raw = findRawProjectBySlug(slug);
    if (!raw || force) {
      raw = await fetchProjectBySlug(slug, { force });
    }

    if (raw && locale === 'en') {
      await ensureFullProjectTranslation(raw);
    }

    return applyProjectTranslations(raw, locale);
  }

  return {
    allProjects,
    completedProjects,
    loading,
    translatingDescriptions,
    error,
    hasProjects,
    detailsBySlug,
    detailLoadingBySlug,
    detailTranslatingBySlug,
    detailErrorBySlug,
    getLocalizedProjects,
    getFeaturedCompletedProjects,
    ensureEnglishDescriptions,
    ensureFullProjectTranslation,
    fetchProjects,
    refreshFeaturedProjects,
    getProjectBySlug,
    fetchProjectBySlug,
    ensureProjectBySlug,
  };
});
