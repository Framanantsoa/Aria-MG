<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Check } from '@lucide/vue';

const props = defineProps({
  solution: {
    type: Object,
    required: true,
  },
});

const { t, tm } = useI18n();

const benefits = computed(() => {
  const list = tm(`${props.solution.i18nKey}.benefits`);
  return Array.isArray(list) ? list : [];
});

const examples = computed(() => {
  const list = tm(`${props.solution.i18nKey}.examples`);
  return Array.isArray(list) ? list : [];
});
</script>

<template>
  <div class="space-y-7">
    <!-- Tools & Technologies -->
    <div>
      <h4 class="text-xs font-bold uppercase tracking-wider text-[#f97316]">
        {{ t('solutions.sections.tools') }}
      </h4>
      <div class="mt-3 flex flex-wrap gap-2">
        <span
          v-for="tool in solution.tools"
          :key="tool"
          class="badge badge-lg badge-outline border-base-300 font-medium"
        >
          {{ tool }}
        </span>
      </div>
    </div>

    <!-- Benefits -->
    <div>
      <h4 class="text-xs font-bold uppercase tracking-wider text-[#f97316]">
        {{ t('solutions.sections.benefits') }}
      </h4>
      <ul class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
        <li
          v-for="(benefit, idx) in benefits"
          :key="idx"
          class="flex items-start gap-2"
        >
          <Check class="w-4 h-4 text-[#f97316] shrink-0 mt-0.5" />
          <span>{{ benefit }}</span>
        </li>
      </ul>
    </div>

    <!-- Project Examples -->
    <div>
      <h4 class="text-xs font-bold uppercase tracking-wider text-[#f97316]">
        {{ t('solutions.sections.examples') }}
      </h4>
      <div class="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div
          v-for="(example, idx) in examples"
          :key="idx"
          class="rounded-2xl bg-base-200/60 border border-base-300/60 p-4"
        >
          <p class="font-bold text-sm">{{ example.title }}</p>
          <p class="mt-1 text-xs opacity-75 leading-relaxed">
            {{ example.summary }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>