<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';

const route = useRoute();
const { t } = useI18n();

const heading = computed(() => {
  const titleKey = route.meta?.titleKey;
  return titleKey ? t(titleKey) : route.meta?.title || '';
});
</script>

<template>
  <section class="max-w-5xl mx-auto px-4 py-16">
    <h1 class="text-3xl font-bold">{{ heading }}</h1>
    <p class="mt-3 opacity-70">{{ t('placeholder.underConstruction') }}</p>
  </section>
</template>
