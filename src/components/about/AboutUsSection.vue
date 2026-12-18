<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Target, Eye } from '@lucide/vue';
import SectionBlock from '../shared/SectionBlock.vue';
import AboutPillarCard from './AboutPillarCard.vue';

defineProps({
  imageSrc: {
    type: String,
    default: '/images/about-us.webp',
  },
});

const { t } = useI18n();

const pillars = computed(() => [
  {
    key: 'mission',
    icon: Target,
    title: t('about.missionTitle'),
    description: t('about.missionDesc'),
  },
  {
    key: 'vision',
    icon: Eye,
    title: t('about.visionTitle'),
    description: t('about.visionDesc'),
  },
]);
</script>

<template>
  <SectionBlock
    id="about-us"
    class="min-h-[55dvh] lg:min-h-[60dvh] flex flex-col justify-center"
    :title="t('about.aboutUsTitle')"
    :description="t('about.aboutUsDesc')"
    index="01"
  >
    <div class="grid grid-cols-1 lg:grid-cols-[70fr_30fr] gap-8 lg:gap-10">
      <!-- Mission & Vision à gauche -->
      <div class="flex flex-col gap-10 lg:gap-12">
        <AboutPillarCard
          v-for="item in pillars"
          :key="item.key"
          :icon="item.icon"
          :title="item.title"
          :description="item.description"
        />
      </div>

      <!-- Image à droite -->
      <div class="rounded-3xl overflow-hidden border border-base-200 bg-base-100 shadow-sm">
        <img
          :src="imageSrc"
          :alt="t('about.aboutUsTitle')"
          loading="lazy"
          class="w-full h-auto block"
        />
      </div>
    </div>
  </SectionBlock>
</template>
