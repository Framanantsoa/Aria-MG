<script setup>
import { useI18n } from 'vue-i18n';
import SectionBlock from '../components/shared/SectionBlock.vue';
import SolutionShowcase from '../components/solutions/SolutionShowcase.vue';
import ReadyCard from '../components/shared/ReadyCard.vue';

const { t } = useI18n();
</script>

<template>
  <div>
    <SectionBlock
      id="our-services"
      :title="t('ourServiceTitle')"
      :description="t('ourServiceDesc')"
    >
      <SolutionShowcase />
    </SectionBlock>

    <!-- Section équipe / industrie (1440x960 - ratio 3:2) -->
    <section
      aria-labelledby="solution-team-title"
      class="w-full border-t border-base-200 bg-base-200/40 py-14 sm:py-16 lg:py-20"
    >
      <div class="max-w-360 mx-auto px-4 sm:px-6 lg:px-10 space-y-8 sm:space-y-10">
        <!-- En-tête de section -->
        <div class="max-w-2xl space-y-2.5">
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#c2410c]">
            {{ t('solution.team.eyebrow') }}
          </p>
          <h2
            id="solution-team-title"
            class="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight"
          >
            {{ t('solution.team.title') }}
          </h2>
          <p class="text-sm sm:text-base opacity-75 leading-relaxed">
            {{ t('solution.team.description') }}
          </p>
        </div>

        <!-- Photo pleine largeur alignée sur max-w-360 -->
        <figure
          v-motion
          :initial="{ opacity: 0, y: 18 }"
          :visibleOnce="{
            opacity: 1,
            y: 0,
            transition: { duration: 550, ease: 'easeOut' },
          }"
          class="group relative w-full h-72 sm:h-96 lg:h-130 overflow-hidden rounded-3xl border border-base-200 bg-base-200 shadow-sm"
        >
          <img
            src="/images/industry-team.webp"
            :alt="t('solution.team.imageAlt')"
            width="1440"
            height="960"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover object-center block transition-transform duration-500 ease-out group-hover:scale-105"
          />

          <div
            class="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/60 via-black/15 to-transparent"
            aria-hidden="true"
          />

          <figcaption
            class="absolute bottom-4 left-5 sm:bottom-6 sm:left-7 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-white/95 drop-shadow-xs"
          >
            {{ t('solution.team.imageCaption') }}
          </figcaption>
        </figure>
      </div>
    </section>

    <ReadyCard />
  </div>
</template>
