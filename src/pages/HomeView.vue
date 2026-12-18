<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowRight, Quote } from '@lucide/vue';
import { useI18n } from 'vue-i18n';
import SectionBlock from '../components/shared/SectionBlock.vue';
import ProjectCard from '../components/projects/ProjectCard.vue';
import HeroVideoStage from '../components/home/HeroVideoStage.vue';
import HeroWelcomePanel from '../components/home/HeroWelcomePanel.vue';
import { useProjects } from '../composables/useProjects';
import {
  whyAriaData,
  methodStepsData,
  statsData,
  clientsData,
  testimonialsData,
} from '../data/home';
import ReadyCard from '../components/shared/ReadyCard.vue';
import StatCard from '../components/home/StatCard.vue';
import WhyAriaCard from '../components/home/WhyAriaCard.vue';
import PartnersSection from '../components/home/PartnersSection.vue';

const { t } = useI18n();

const projectsSection = ref(null);
const stageRef = ref(null);
const cardRefs = ref([]);
const spotlightIndex = ref(-1);

let observer = null;
let rafId = null;

const {
  featuredCompletedProjects,
  loading,
  error,
  fetchProjects,
} = useProjects();

function scrollToProjects(extraOffset = 110) {
  const el = projectsSection.value?.$el ?? projectsSection.value;
  if (!el) return;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const headerOffset = window.innerWidth >= 1024 ? 112 : 104;
  const maxScrollY = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );

  const baseTargetY = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  const rawTargetY = baseTargetY + extraOffset;
  const targetY = Math.min(maxScrollY, Math.max(0, rawTargetY));

  if (Math.abs(targetY - window.scrollY) < 4) return;

  window.scrollTo({
    top: targetY,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}

function getLogoSurfaceClass(surface) {
  if (surface === 'dark') {
    return 'bg-neutral text-neutral-content border-neutral/80';
  }
  if (surface === 'light') {
    return 'bg-white text-neutral border-base-300';
  }
  // Adaptive high-contrast surface across both light and dark daisyUI themes
  return 'bg-base-100/95 dark:bg-neutral border-base-200';
}

function updateSpotlight() {
  const stage = stageRef.value;
  if (!stage) return;

  const stageRect = stage.getBoundingClientRect();
  const stageCenter = stageRect.left + stageRect.width / 2;

  let closestIdx = -1;
  let closestDist = Infinity;

  cardRefs.value.forEach((el, idx) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cardCenter = rect.left + rect.width / 2;
    const dist = Math.abs(cardCenter - stageCenter);
    if (dist < closestDist && dist < rect.width * 0.9) {
      closestDist = dist;
      closestIdx = idx;
    }
  });

  spotlightIndex.value = closestIdx;
}

function startSpotlightLoop() {
  const tick = () => {
    updateSpotlight();
    rafId = window.requestAnimationFrame(tick);
  };
  rafId = window.requestAnimationFrame(tick);
}

onMounted(async () => {
  await nextTick();
  if (typeof window === 'undefined') return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  if ('IntersectionObserver' in window && stageRef.value) {
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !rafId) {
          startSpotlightLoop();
        } else if (!visible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(stageRef.value);
  } else {
    startSpotlightLoop();
  }
});

onBeforeUnmount(() => {
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (observer) {
    observer.disconnect();
    observer = null;
  }
});
</script>

<template>
  <div>
    <!-- Section 1 (~90dvh) : Vidéo 16:9 à gauche, Hero de bienvenue à droite -->
    <section
      class="w-full min-h-[90dvh] lg:h-[90dvh] border-b border-base-200 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 px-4 py-6 sm:px-6 lg:px-10 lg:py-6">
      <HeroVideoStage src="/hero-back.mp4" />

      <HeroWelcomePanel @explore="scrollToProjects(85)" />
    </section>

    <!-- Section Selected projects -->
    <SectionBlock index="01" id="projets" ref="projectsSection" :title="t('selectedProjectsTitle')"
      :description="t('selectedProjectsDesc')">
      <!-- Chargement -->
      <div v-if="loading" class="grid grid-cols-1 lg:grid-cols-3 gap-7">
        <div v-for="n in 3" :key="n" class="card bg-base-200 min-h-116 animate-pulse" />
      </div>

      <!-- Erreur -->
      <div v-else-if="error" role="alert" class="alert alert-error">
        <span>{{ t('error') }} ({{ error }})</span>
        <button type="button" class="btn btn-sm" @click="fetchProjects({ force: true })">
          {{ t('retry') }}
        </button>
      </div>

      <!-- Grille des 3 projets terminés aléatoires -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-7">
        <ProjectCard v-for="project in featuredCompletedProjects" :key="project.id" :project="project" />
      </div>

      <!-- Bouton Voir plus en bas de section -->
      <div class="mt-12 flex justify-center">
        <RouterLink to="/realisations" class="btn btn-outline btn-sm sm:btn-md gap-2">
          <span>{{ t('seeMore') }}</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>
    </SectionBlock>

    <!-- Section Why ARIA -->
    <SectionBlock index="02" id="why-aria" :title="t('homePage.whyAria.title')"
      :description="t('homePage.whyAria.description')">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <WhyAriaCard v-for="(item, idx) in whyAriaData" :key="item.id" :code="item.code"
          :title="t(`${item.i18nKey}.title`)" :description="t(`${item.i18nKey}.description`)" :accent="item.accent"
          :delay-index="idx" />
      </div>
    </SectionBlock>

    <!-- Section Our method -->
    <SectionBlock index="03" id="method" :title="t('homePage.method.title')"
      :description="t('homePage.method.description')">
      <ol class="relative grid grid-cols-1 lg:grid-cols-5 gap-y-6 lg:gap-y-0 lg:gap-x-5">
        <li v-for="(step, idx) in methodStepsData" :key="step.id"
          class="relative flex items-start gap-4 lg:flex-col lg:items-stretch lg:gap-5 group">
          <!-- Connecteur vertical (mobile) -->
          <span v-if="idx < methodStepsData.length - 1" aria-hidden="true"
            class="lg:hidden absolute left-5 top-10 -bottom-6 w-0.5 bg-linear-to-b from-[#f97316] to-[#f97316]/20" />

          <!-- Ligne de progression + pastille orange (haut sur desktop, gauche sur mobile) -->
          <div class="relative flex items-center shrink-0 lg:w-full">
            <div
              class="relative z-10 w-10 h-10 rounded-full bg-[#f97316] text-white font-mono text-sm font-bold flex items-center justify-center shadow-md shadow-[#f97316]/25 ring-4 ring-base-100 shrink-0 transition-transform duration-200 group-hover:scale-105">
              {{ idx + 1 }}
            </div>

            <!-- Connecteur horizontal (desktop) -->
            <span v-if="idx < methodStepsData.length - 1" aria-hidden="true"
              class="hidden lg:block h-0.5 flex-1 ml-3 -mr-5 bg-linear-to-r from-[#f97316]/70 to-[#f97316]/15" />
          </div>

          <!-- Carte détaillée -->
          <article
            class="flex-1 w-full rounded-2xl bg-base-100 border border-base-200 hover:border-[#f97316]/50 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col gap-2.5 lg:h-full">
            <h3 class="text-base sm:text-lg font-bold leading-snug">
              {{ t(`${step.i18nKey}.title`) }}
            </h3>
            <p class="text-sm leading-relaxed opacity-80">
              {{ t(`${step.i18nKey}.description`) }}
            </p>
          </article>
        </li>
      </ol>
    </SectionBlock>

    <!-- Section ARIA in figures -->
    <section id="chiffres" class="w-full bg-base-200/70 border-t border-base-200 py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div class="max-w-7xl mx-auto space-y-10">
        <div class="text-center space-y-2">
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#c2410c]">
            {{ t('homePage.stats.eyebrow') }}
          </p>
          <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {{ t('homePage.stats.title') }}
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard v-for="stat in statsData" :key="stat.id" :value="stat.value" :label="t(`${stat.i18nKey}.label`)"
            :highlight="stat.highlight" />
        </div>
      </div>
    </section>

    <!-- Section Clients (Right-to-Left) -->
    <PartnersSection :clients="clientsData" />

    <!-- Section Testimonials -->
    <section id="temoignages"
      class="w-full bg-base-200/60 border-t border-base-200 py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div class="max-w-7xl mx-auto space-y-12">
        <div class="text-center space-y-3 max-w-2xl mx-auto">
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#c2410c]">
            {{ t('homePage.testimonials.eyebrow') }}
          </p>
          <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {{ t('homePage.testimonials.title') }}
          </h2>
          <p class="text-sm sm:text-base opacity-75 leading-relaxed">
            {{ t('homePage.testimonials.description') }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          <article v-for="item in testimonialsData" :key="item.id"
            class="rounded-3xl bg-base-100 border border-base-200 p-7 sm:p-8 shadow-xs flex flex-col justify-between gap-6">
            <div class="space-y-4">
              <Quote class="w-7 h-7 text-[#c2410c]" />
              <blockquote class="text-sm sm:text-base leading-relaxed opacity-85">
                {{ t(`${item.i18nKey}.quote`) }}
              </blockquote>
            </div>

            <footer class="pt-5 border-t border-base-200/80 flex items-center gap-3.5">
              <span class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0" :class="item.accent === 'blue'
                ? 'bg-blue-500/15 text-blue-600'
                : 'bg-[#f97316]/15 text-[#c2410c]'
                ">
                {{ item.initial }}
              </span>
              <div class="min-w-0">
                <p class="font-bold text-sm leading-tight">
                  {{ t(`${item.i18nKey}.role`) }}
                </p>
                <p class="text-xs uppercase tracking-wider opacity-65 mt-0.5 truncate">
                  {{ t(`${item.i18nKey}.author`) }}
                </p>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </section>

    <ReadyCard />
  </div>
</template>

<style scoped>
@keyframes aria-marquee-rtl {
  0% {
    transform: translate3d(0, 0, 0);
  }

  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

.clients-marquee {
  animation: aria-marquee-rtl 42s linear infinite;
  will-change: transform;
}

/* Pause track smoothly when hovering any client card */
.clients-marquee:has(.client-card:hover) {
  animation-play-state: paused;
}

/* Lift & highlight whichever card is hovered */
.client-card:hover {
  transform: translateY(-4px) scale(1.06);
  opacity: 1;
  border-color: rgb(249 115 22 / 0.8);
  box-shadow: 0 12px 24px -8px rgb(0 0 0 / 0.16);
}

/* Pause track smoothly when hovering or focusing any client card */
.clients-marquee:has(.client-card:hover),
.clients-marquee:has(.client-card:focus-visible) {
  animation-play-state: paused;
}

/* Subtle marron shift + lift when hovered or keyboard-focused */
.client-card:hover,
.client-card:focus-visible {
  background-color: #362016;
  transform: translateY(-3px) scale(1.05);
  opacity: 1;
  border-color: rgb(249 115 22 / 0.65);
  box-shadow: 0 10px 22px -8px rgb(0 0 0 / 0.25);
}

@media (prefers-reduced-motion: reduce) {
  .clients-marquee {
    animation: none;
  }
}
</style>
