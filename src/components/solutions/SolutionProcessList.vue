<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps({
  i18nKey: {
    type: String,
    required: true,
  },
});

const { t, tm } = useI18n();

const steps = computed(() => {
  const list = tm(`${props.i18nKey}.process`);
  return Array.isArray(list) ? list : [];
});
</script>

<template>
  <div class="space-y-4">
    <h4 class="text-xs font-bold uppercase tracking-wider text-[#f97316]">
      {{ t('solutions.tabs.process') }}
    </h4>

    <ol class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <li
        v-for="(step, index) in steps"
        :key="index"
        class="rounded-2xl bg-base-200/50 border border-base-300/60 p-4 flex items-start gap-3.5"
      >
        <span class="text-xs font-bold text-[#f97316] tabular-nums pt-0.5 shrink-0">
          {{ String(index + 1).padStart(2, '0') }}
        </span>
        <div>
          <p class="font-semibold text-sm sm:text-base">{{ step.title }}</p>
          <p class="mt-1 text-xs sm:text-sm opacity-75 leading-relaxed">
            {{ step.description }}
          </p>
        </div>
      </li>
    </ol>
  </div>
</template>
