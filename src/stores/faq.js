import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { translateFrToEn } from '../utils/translate';
import { getApiBaseUrl, getEnvNumber } from '../utils/env';

const API_BASE_URL = getApiBaseUrl();
const FAQ_API_URL = `${API_BASE_URL}/faq`;
const CACHE_TTL_MINUTES = getEnvNumber('VITE_CACHE_TTL_MINUTES', 15, { min: 0.1 });
const CACHE_TTL_MS = CACHE_TTL_MINUTES * 60 * 1000;   // Default 15min

const TRANSLATION_STORAGE_KEY = 'aria_faq_en_cache_v3';

function loadPersistedTranslations() {
  try {
    const raw = localStorage.getItem(TRANSLATION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function savePersistedTranslations(cache) {
  try {
    localStorage.setItem(TRANSLATION_STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota errors
  }
}

export const useFaqStore = defineStore('faq', () => {
  const rawItems = ref([]);
  const loading = ref(false);
  const translating = ref(false);
  const error = ref(null);
  const lastFetchedAt = ref(0);

  // Cache keyed by `${id}:${updatedAt}` -> { category, question, answer }
  const enTranslations = ref(loadPersistedTranslations());

  let inflightFetch = null;
  let inflightTranslate = null;

  const hasItems = computed(() => rawItems.value.length > 0);

  async function ensureEnglishTranslations() {
    if (!rawItems.value.length) return;
    if (inflightTranslate) return inflightTranslate;

    const itemsNeedingTranslation = rawItems.value.filter((item) => {
      const key = `${item.id}:${item.updatedAt || ''}`;
      return !enTranslations.value[key];
    });

    if (!itemsNeedingTranslation.length) return;

    translating.value = true;

    inflightTranslate = (async () => {
      try {
        // 1. Collect and translate unique uncached categories in parallel
        const categoryMap = new Map();
        for (const item of rawItems.value) {
          const key = `${item.id}:${item.updatedAt || ''}`;
          const cached = enTranslations.value[key];
          if (cached?.category && item.category) {
            categoryMap.set(item.category, cached.category);
          }
        }

        const uncachedCategories = [
          ...new Set(
            itemsNeedingTranslation
              .map((i) => i.category)
              .filter((cat) => cat && !categoryMap.has(cat))
          ),
        ];

        await Promise.all(
          uncachedCategories.map(async (cat) => {
            const res = await translateFrToEn(cat);
            categoryMap.set(cat, res.ok ? res.text : cat);
          })
        );

        // 2. Translate all uncached questions & answers in parallel
        const translatedEntries = await Promise.all(
          itemsNeedingTranslation.map(async (item) => {
            const key = `${item.id}:${item.updatedAt || ''}`;
            const [qRes, aRes] = await Promise.all([
              translateFrToEn(item.question),
              translateFrToEn(item.answer),
            ]);

            // Only persist to cache if both question and answer translated cleanly
            if (!qRes.ok || !aRes.ok) {
              return null;
            }

            return [
              key,
              {
                category: item.category
                  ? categoryMap.get(item.category) || item.category
                  : 'General',
                question: qRes.text,
                answer: aRes.text,
              },
            ];
          })
        );

        const validEntries = translatedEntries.filter(Boolean);
        if (validEntries.length) {
          const nextCache = {
            ...enTranslations.value,
            ...Object.fromEntries(validEntries),
          };
          enTranslations.value = nextCache;
          savePersistedTranslations(nextCache);
        }
      } finally {
        translating.value = false;
        inflightTranslate = null;
      }
    })();

    return inflightTranslate;
  }

  async function fetchFaq({ force = false, locale = 'fr' } = {}) {
    const isFresh =
      hasItems.value &&
      !error.value &&
      Date.now() - lastFetchedAt.value < CACHE_TTL_MS;

    if (isFresh && !force) {
      if (locale === 'en') {
        await ensureEnglishTranslations();
      }
      return rawItems.value;
    }

    if (inflightFetch && !force) {
      return inflightFetch;
    }

    if (!hasItems.value || force) {
      loading.value = true;
    }
    error.value = null;

    inflightFetch = (async () => {
      try {
        const response = await fetch(FAQ_API_URL);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        const list = Array.isArray(data.items) ? data.items : [];

        rawItems.value = list
          .filter((item) => item.published !== false)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

        lastFetchedAt.value = Date.now();

        if (locale === 'en') {
          await ensureEnglishTranslations();
        }

        return rawItems.value;
      } catch (err) {
        error.value = err?.message || 'Network error';
        return rawItems.value;
      } finally {
        loading.value = false;
        inflightFetch = null;
      }
    })();

    return inflightFetch;
  }

  function getLocalizedItems(locale) {
    return rawItems.value.map((item, idx) => {
      const key = `${item.id}:${item.updatedAt || ''}`;
      const translation = locale === 'en' ? enTranslations.value[key] : null;

      return {
        ...item,
        ...(translation || {}),
        number: String(idx + 1).padStart(2, '0'),
      };
    });
  }

  function getGroupedFaq(locale) {
    const groupsMap = new Map();

    for (const item of getLocalizedItems(locale)) {
      const cat = item.category || (locale === 'en' ? 'General' : 'Général');
      if (!groupsMap.has(cat)) {
        groupsMap.set(cat, []);
      }
      groupsMap.get(cat).push(item);
    }

    return Array.from(groupsMap.entries()).map(([category, items]) => ({
      category,
      items,
    }));
  }

  return {
    rawItems,
    loading,
    translating,
    error,
    hasItems,
    fetchFaq,
    ensureEnglishTranslations,
    getLocalizedItems,
    getGroupedFaq,
  };
});
