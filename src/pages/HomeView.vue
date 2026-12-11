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
      class="w-full min-h-[90dvh] lg:h-[90dvh] border-b border-base-200 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 px-4 py-6 sm:px-6 lg:px-10 lg:py-6"
    >
      <HeroVideoStage src="/hero-back.mp4" />

      <HeroWelcomePanel @explore="scrollToProjects(85)" />
    </section>

    <!-- Section Selected projects -->
    <SectionBlock
      index="01"
      id="projets"
      ref="projectsSection"
      :title="t('selectedProjectsTitle')"
      :description="t('selectedProjectsDesc')"
    >
      <!-- Chargement -->
      <div v-if="loading" class="grid grid-cols-1 lg:grid-cols-3 gap-7">
        <div v-for="n in 3" :key="n" class="card bg-base-200 min-h-116 animate-pulse" />
      </div>

      <!-- Erreur -->
      <div v-else-if="error" role="alert" class="alert alert-error">
        <span>{{ t('error') }} ({{ error }})</span>
        <button
          type="button"
          class="btn btn-sm"
          @click="fetchProjects({ force: true })"
        >
          {{ t('retry') }}
        </button>
      </div>

      <!-- Grille des 3 projets terminés aléatoires -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-7">
        <ProjectCard
          v-for="project in featuredCompletedProjects"
          :key="project.id"
          :project="project"
        />
      </div>

      <!-- Bouton Voir plus en bas de section -->
      <div class="mt-12 flex justify-center">
        <RouterLink
          to="/realisations"
          class="btn btn-outline btn-sm sm:btn-md gap-2"
        >
          <span>{{ t('seeMore') }}</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>
    </SectionBlock>

    <!-- Section Why ARIA -->
    <SectionBlock
      index="02"
      id="why-aria"
      :eyebrow="t('homePage.whyAria.eyebrow')"
      :title="t('homePage.whyAria.title')"
      :description="t('homePage.whyAria.description')"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="item in whyAriaData"
          :key="item.id"
          class="relative overflow-hidden rounded-2xl bg-base-100 border border-base-200 p-6 sm:p-7 shadow-xs flex flex-col gap-3"
        >
          <span
            class="absolute inset-x-0 top-0 h-1"
            :class="item.accent === 'secondary' ? 'bg-secondary' : 'bg-[#c2410c]'"
          />
          <span class="font-mono text-xs sm:text-sm tracking-widest text-[#c2410c]">
            {{ item.code }}
          </span>
          <h3 class="text-lg sm:text-xl font-bold leading-snug">
            {{ t(`${item.i18nKey}.title`) }}
          </h3>
          <p class="text-sm leading-relaxed opacity-80">
            {{ t(`${item.i18nKey}.description`) }}
          </p>
        </article>
      </div>
    </SectionBlock>

    <!-- Section Our method -->
    <SectionBlock
      index="03"
      id="method"
      :eyebrow="t('homePage.method.eyebrow')"
      :title="t('homePage.method.title')"
      :description="t('homePage.method.description')"
    >
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <article
          v-for="step in methodStepsData"
          :key="step.id"
          class="rounded-2xl bg-base-100 border border-base-200 p-6 shadow-xs flex flex-col gap-3"
        >
          <span class="font-mono text-xs sm:text-sm tracking-widest text-[#c2410c]">
            {{ step.code }}
          </span>
          <h3 class="text-base sm:text-lg font-bold leading-snug">
            {{ t(`${step.i18nKey}.title`) }}
          </h3>
          <p class="text-sm leading-relaxed opacity-80">
            {{ t(`${step.i18nKey}.description`) }}
          </p>
        </article>
      </div>
    </SectionBlock>

    <!-- Section ARIA in figures -->
    <section
      id="chiffres"
      class="w-full bg-base-200/70 border-t border-base-200 py-16 sm:py-20 px-4 sm:px-6 lg:px-10"
    >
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
          <div
            v-for="stat in statsData"
            :key="stat.id"
            class="rounded-2xl bg-base-100 border border-base-200 px-6 py-8 sm:py-10 shadow-xs flex flex-col items-center justify-center text-center gap-3"
          >
            <span
              class="text-4xl sm:text-5xl font-extrabold tracking-tight"
              :class="stat.highlight ? 'text-[#c2410c]' : ''"
            >
              {{ stat.value }}
            </span>
            <span class="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] opacity-75 max-w-44 leading-snug">
              {{ t(`${stat.i18nKey}.label`) }}
            </span>
          </div>
        </div>
      </div>
    </section>

<!-- Section Clients (Right-to-Left Center-Spotlight Marquee, pauses & lifts on hover) -->
    <section
      id="clients"
      class="w-full bg-base-100 border-t border-base-200 py-16 sm:py-20 overflow-hidden"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-12 text-center space-y-2">
        <p class="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#c2410c]">
          {{ t('homePage.clients.eyebrow') }}
        </p>
        <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight">
          {{ t('homePage.clients.title') }}
        </h2>
      </div>

      <div ref="stageRef" class="relative w-full py-3">
        <!-- Subtle edge fade masks -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-linear-to-r from-base-100 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-linear-to-l from-base-100 to-transparent z-10"
        />

        <div class="clients-marquee flex w-max items-center gap-5 sm:gap-6 px-3">
          <div
            v-for="(client, idx) in clientsData"
            :key="`a-${client.id}`"
            :ref="(el) => { if (el) cardRefs[idx] = el; }"
            tabindex="0"
            class="client-card w-48 sm:w-56 h-24 sm:h-28 shrink-0 rounded-2xl border px-5 flex items-center justify-center transition-all duration-300 focus:outline-none"
            :class="
              spotlightIndex === idx
                ? 'bg-[#362016] border-[#f97316]/55 scale-105 shadow-md opacity-100 z-2'
                : 'bg-[#2A1810] border-[#42281c] scale-95 opacity-85'
            "
          >
            <img
              :src="client.logo"
              :alt="client.name"
              loading="lazy"
              class="max-h-14 sm:max-h-16 w-auto max-w-full object-contain select-none"
            />
          </div>

          <div
            v-for="(client, idx) in clientsData"
            :key="`b-${client.id}`"
            :ref="(el) => { if (el) cardRefs[clientsData.length + idx] = el; }"
            aria-hidden="true"
            class="client-card w-48 sm:w-56 h-24 sm:h-28 shrink-0 rounded-2xl border px-5 flex items-center justify-center transition-all duration-300"
            :class="
              spotlightIndex === clientsData.length + idx
                ? 'bg-[#362016] border-[#f97316]/55 scale-105 shadow-md opacity-100 z-2'
                : 'bg-[#2A1810] border-[#42281c] scale-95 opacity-85'
            "
          >
            <img
              :src="client.logo"
              :alt="client.name"
              loading="lazy"
              class="max-h-14 sm:max-h-16 w-auto max-w-full object-contain select-none"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Section Testimonials -->
    <section
      id="temoignages"
      class="w-full bg-base-200/60 border-t border-base-200 py-16 sm:py-20 px-4 sm:px-6 lg:px-10"
    >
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
          <article
            v-for="item in testimonialsData"
            :key="item.id"
            class="rounded-3xl bg-base-100 border border-base-200 p-7 sm:p-8 shadow-xs flex flex-col justify-between gap-6"
          >
            <div class="space-y-4">
              <Quote class="w-7 h-7 text-[#c2410c]" />
              <blockquote class="text-sm sm:text-base leading-relaxed opacity-85">
                {{ t(`${item.i18nKey}.quote`) }}
              </blockquote>
            </div>

            <footer class="pt-5 border-t border-base-200/80 flex items-center gap-3.5">
              <span
                class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                :class="
                  item.accent === 'blue'
                    ? 'bg-blue-500/15 text-blue-600'
                    : 'bg-[#f97316]/15 text-[#c2410c]'
                "
              >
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
