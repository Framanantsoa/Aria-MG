<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { Pause, Play } from '@lucide/vue';
import PartnersMarquee from './PartnersMarquee.vue';

defineProps({
  id: {
    type: String,
    default: 'clients',
  },
  clients: {
    type: Array,
    required: true,
  },
  bordered: {
    type: Boolean,
    default: true,
  },
});

const { t } = useI18n();
const isPaused = ref(false);

function togglePause() {
  isPaused.value = !isPaused.value;
}
</script>

<template>
  <section
    :id="id"
    class="w-full bg-base-100 py-16 sm:py-20"
    :class="bordered ? 'border-t border-base-200' : ''"
  >
    <div class="max-w-360 mx-auto px-4 sm:px-6 lg:px-10">
      <div class="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="text-center sm:text-left space-y-2">
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#c2410c]">
            {{ t('homePage.clients.eyebrow') }}
          </p>
          <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {{ t('homePage.clients.title') }}
          </h2>
        </div>

        <button
          type="button"
          :aria-pressed="isPaused"
          class="btn btn-sm btn-outline self-center sm:self-auto gap-2 border-base-300 hover:border-[#f97316] hover:bg-[#f97316]/10"
          @click="togglePause"
        >
          <Play v-if="isPaused" class="w-4 h-4 text-[#f97316]" />
          <Pause v-else class="w-4 h-4 text-[#f97316]" />
        </button>
      </div>

      <PartnersMarquee :clients="clients" :paused="isPaused" />
    </div>
  </section>
</template>