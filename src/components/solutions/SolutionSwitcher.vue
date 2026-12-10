<script setup>
import { useI18n } from 'vue-i18n';

defineProps({
  items: {
    type: Array,
    required: true,
  },
  activeId: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(['select']);
const { t } = useI18n();
</script>

<template>
  <div
    role="tablist"
    :aria-label="t('solutions.switcherLabel')"
    class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3"
  >
    <button
      v-for="item in items"
      :key="item.id"
      type="button"
      role="tab"
      :aria-selected="activeId === item.id"
      class="text-left rounded-2xl p-4 border transition-all cursor-pointer"
      :class="
        activeId === item.id
          ? 'bg-[#f97316]/15 border-[#f97316] shadow-sm'
          : 'bg-base-200/60 border-base-300/70 hover:border-[#f97316]/50'
      "
      @click="emit('select', item.id)"
    >
      <div class="flex items-center justify-between text-xs font-bold tracking-wider">
        <span class="text-[#f97316]">{{ item.code }} / {{ item.total }}</span>
        <span
          class="w-2 h-2 rounded-full transition-opacity"
          :class="activeId === item.id ? 'bg-[#f97316] opacity-100' : 'opacity-0'"
        />
      </div>
      <p class="mt-1.5 font-bold text-sm sm:text-base leading-snug">
        {{ t(`${item.i18nKey}.shortTitle`) }}
      </p>
    </button>
  </div>
</template>
