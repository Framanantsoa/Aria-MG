<script setup>
import { ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { ChevronDown, ChevronUp } from '@lucide/vue';
import { solutionsData } from '../../data/solutions';
import SolutionSwitcher from './SolutionSwitcher.vue';
import SolutionStage from './SolutionStage.vue';
import SolutionProcessList from './SolutionProcessList.vue';
import SolutionDetailsPanel from './SolutionDetailsPanel.vue';

const { t } = useI18n();

const activeId = ref(solutionsData[0].id);
const detailsOpen = ref(true);
const activeSubTab = ref('process'); // 'process' | 'details'

const currentSolution = ref(solutionsData[0]);

watch(activeId, (newId) => {
  const found = solutionsData.find((item) => item.id === newId);
  if (found) {
    currentSolution.value = found;
  }
});
</script>

<template>
  <div class="space-y-6">
    <SolutionSwitcher
      :items="solutionsData"
      :active-id="activeId"
      @select="(id) => (activeId = id)"
    />

    <SolutionStage :solution="currentSolution" />

    <!-- Expandable Deep Dive -->
    <div class="rounded-3xl bg-base-100 border border-base-200 p-6 sm:p-8 space-y-6">
      <div class="max-w-2xl">
        <button
          type="button"
          class="inline-flex items-center gap-2 font-bold text-base sm:text-lg cursor-pointer hover:text-[#f97316] transition-colors"
          @click="detailsOpen = !detailsOpen"
        >
          <span>{{ t('solutions.learnMore') }}</span>
          <ChevronUp v-if="detailsOpen" class="w-4 h-4" />
          <ChevronDown v-else class="w-4 h-4" />
        </button>
        <p class="mt-2 text-sm opacity-75 leading-relaxed">
          {{ t(`${currentSolution.i18nKey}.overview`) }}
        </p>
      </div>

      <!-- Sub-view tabs: reste à sa place, puis devient sticky sous la navbar (h-24) au scroll -->
      <div
        v-if="detailsOpen"
        class="sticky top-24 z-30 -mx-6 sm:-mx-8 px-6 sm:px-8 py-3 bg-base-100/95 backdrop-blur border-y border-base-200 flex justify-start sm:justify-end"
      >
        <div role="tablist" class="tabs tabs-box shrink-0">
          <button
            type="button"
            role="tab"
            class="tab"
            :class="{ 'tab-active bg-[#f97316]! text-white!': activeSubTab === 'process' }"
            @click="activeSubTab = 'process'"
          >
            {{ t('solutions.tabs.process') }}
          </button>
          <button
            type="button"
            role="tab"
            class="tab"
            :class="{ 'tab-active bg-[#f97316]! text-white!': activeSubTab === 'details' }"
            @click="activeSubTab = 'details'"
          >
            {{ t('solutions.tabs.details') }}
          </button>
        </div>
      </div>

      <div v-if="detailsOpen" class="pt-2">
        <SolutionProcessList
          v-if="activeSubTab === 'process'"
          :i18n-key="currentSolution.i18nKey"
        />
        <SolutionDetailsPanel
          v-else
          :solution="currentSolution"
        />
      </div>
    </div>
  </div>
</template>
