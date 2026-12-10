<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ArrowUpRight } from '@lucide/vue';

const props = defineProps({
  solution: {
    type: Object,
    required: true,
  },
});

const { t, tm } = useI18n();

const highlights = computed(() => {
  const list = tm(`${props.solution.i18nKey}.highlights`);
  return Array.isArray(list) ? list : [];
});
</script>

<template>
  <div
    class="rounded-3xl bg-base-100 border border-base-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
  >
    <!-- Visual -->
    <div class="lg:col-span-5 relative min-h-60 sm:min-h-72 lg:min-h-full bg-base-200 overflow-hidden">
      <img
        :src="solution.image"
        :alt="t(`${solution.i18nKey}.title`)"
        class="w-full h-full object-cover block"
        loading="lazy"
      />
      <div
        class="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>

    <!-- Summary & Actions -->
    <div class="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
      <span class="text-xs font-bold tracking-widest text-[#f97316]">
        {{ solution.code }} / {{ solution.total }}
      </span>

      <h3 class="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
        {{ t(`${solution.i18nKey}.title`) }}
      </h3>

      <p class="mt-2.5 text-sm sm:text-base opacity-80 leading-relaxed">
        {{ t(`${solution.i18nKey}.subtitle`) }}
      </p>

      <ul class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
        <li
          v-for="(point, idx) in highlights"
          :key="idx"
          class="flex items-center gap-2"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-[#f97316] shrink-0" />
          <span>{{ point }}</span>
        </li>
      </ul>

      <div class="mt-7 flex flex-wrap items-center gap-4">
        <RouterLink
          :to="solution.quoteRoute"
          class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-1.5"
        >
          <span>{{ t('solutions.ctaQuote') }}</span>
          <ArrowUpRight class="w-4 h-4" />
        </RouterLink>
      </div>
    </div>
  </div>
</template>
