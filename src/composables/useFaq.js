import { computed, watch, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import { useFaqStore } from '../stores/faq';

export function useFaq() {
  const { locale } = useI18n();
  const store = useFaqStore();
  const { loading, translating, error } = storeToRefs(store);

  const groupedFaq = computed(() => store.getGroupedFaq(locale.value));

  watch(locale, (nextLocale) => {
    if (nextLocale === 'en') {
      store.ensureEnglishTranslations();
    }
  });

  onMounted(() => {
    store.fetchFaq({ locale: locale.value });
  });

  return {
    groupedFaq,
    loading,
    translating,
    error,
    fetchFaq: (options = {}) =>
      store.fetchFaq({ locale: locale.value, ...options }),
  };
}
