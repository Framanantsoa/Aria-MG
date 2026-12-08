import { ref, computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

const FAQ_API_URL = 'https://www.aria-mg.com/api/faq';

// Surcharges anglaises indexées par id (avec repli automatique sur les données de l'API)
const enFaqOverrides = {
  cmwj8ja0w0001j9aywa7btgjf: {
    category: 'Services',
    question: 'What services does ARIA offer?',
    answer:
      'ARIA supports businesses across four areas of expertise: web & mobile development, branding & graphic design, digital marketing & social media, and enterprise solutions (AI & automation).',
  },
  cmwj8ja0w0002j9ayv0m2ga02: {
    category: 'Quotes',
    question: 'How do I get a quote?',
    answer:
      'Fill out the 3-step quote form: your needs, then languages, and finally your contact details. We get back to you with a detailed proposal within 24 business hours.',
  },
  cmwj8ja0w0003j9ayb2k6isdl: {
    category: 'Pricing',
    question: 'How much does a website cost?',
    answer:
      'Pricing depends on scope (pages, features, content). A showcase website starts at a moderate budget; an e-commerce store or custom application is scoped after analysis. Quotes are free.',
  },
  cmwj8ja0w0004j9ayxatf7253: {
    category: 'Methodology',
    question: 'What is your workflow process?',
    answer:
      'Five steps: analysis & strategy, design & wireframing, development, launch, then follow-up & optimization. You have a single point of contact from start to finish.',
  },
  cmwj8ja0w0005j9aysyt85zn6: {
    category: 'Methodology',
    question: 'What are the delivery timelines?',
    answer:
      'A showcase website typically takes 1 to 2 weeks, depending on content and reviews. A clear schedule is set as soon as the project starts.',
  },
  cmwj8ja0w0006j9aybd1pbqei: {
    category: 'Services',
    question: 'Do you work with clients outside Madagascar?',
    answer:
      'Yes. We work with clients in Madagascar and internationally, in French and English, with regular remote check-ins.',
  },
};

function localizeFaqItem(item, locale) {
  if (locale !== 'en') return item;
  const override = enFaqOverrides[item.id];
  if (!override) return item;
  return {
    ...item,
    ...override,
  };
}

export function useFaq() {
  const { locale } = useI18n();

  const rawItems = ref([]);
  const loading = ref(true);
  const error = ref(null);

  async function fetchFaq() {
    loading.value = true;
    error.value = null;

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
    } catch (err) {
      error.value = err?.message || 'Network error';
    } finally {
      loading.value = false;
    }
  }

  // Questions traduites + numérotées globalement (01, 02...)
  const localizedItems = computed(() =>
    rawItems.value.map((item, idx) => {
      const localized = localizeFaqItem(item, locale.value);
      return {
        ...localized,
        number: String(idx + 1).padStart(2, '0'),
      };
    })
  );

  // Regroupement par catégorie en conservant l'ordre d'apparition
  const groupedFaq = computed(() => {
    const groupsMap = new Map();

    for (const item of localizedItems.value) {
      const cat = item.category || 'General';
      if (!groupsMap.has(cat)) {
        groupsMap.set(cat, []);
      }
      groupsMap.get(cat).push(item);
    }

    return Array.from(groupsMap.entries()).map(([category, items]) => ({
      category,
      items,
    }));
  });

  onMounted(() => {
    fetchFaq();
  });

  return {
    groupedFaq,
    loading,
    error,
    fetchFaq,
  };
}
