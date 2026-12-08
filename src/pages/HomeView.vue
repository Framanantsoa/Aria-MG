<script setup>
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowDown, ArrowRight } from '@lucide/vue';
import { useI18n } from 'vue-i18n';
import SectionBlock from '../components/SectionBlock.vue';
import ProjectCard from '../components/ProjectCard.vue';

const { t } = useI18n();

const projectsSection = ref(null);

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

const projects = ref([]);
const loading = ref(true);
const error = ref(null);

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandomCompletedProjects(completedList, previousIds = []) {
  if (completedList.length <= 3) {
    return shuffleArray(completedList);
  }

  let candidate = shuffleArray(completedList).slice(0, 3);
  let attempts = 0;

  while (attempts < 5 && candidate.map((p) => 
   p.id).join(',') === previousIds.join(',')
  ) {
    candidate = shuffleArray(completedList).slice(0, 3);
    attempts++;
  }

  return candidate;
}

async function fetchProjects() {
  loading.value = true;
  error.value = null;

  try {
    const response = await fetch('https://www.aria-mg.com/api/projects');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    const list = Array.isArray(data.items) ? data.items : [];
    const completed = list.filter((p) => p.published !== false && p.status === 'COMPLETED');
    const previousIds = projects.value.map((p) => p.id);

    projects.value = pickRandomCompletedProjects(completed, previousIds);
  } catch (err) {
    error.value = err?.message || 'Erreur réseau';
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchProjects();
});
</script>

<template>
  <div>
    <!-- Section 1 (~90dvh) : Vidéo 16:9 ajustée à gauche, Hero réduit à droite -->
    <section
      class="w-full min-h-[90dvh] lg:h-[90dvh] border-b border-base-200 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 px-4 py-6 sm:px-6 lg:px-10 lg:py-6"
    >
      <!-- Gauche : Conteneur 16:9 (1920x1080) ajusté à la hauteur et largeur disponibles -->
      <div class="lg:col-span-8 xl:col-span-9 w-full h-full flex items-center justify-center min-h-0">
        <div
          class="relative aspect-video w-full max-w-full max-h-full rounded-2xl overflow-hidden bg-neutral shadow-sm"
        >
          <video
            src="/hero-back.mp4"
            autoplay
            muted
            loop
            playsinline
            preload="metadata"
            class="w-full h-full object-cover block"
          />
          <div class="absolute inset-0 bg-neutral/20 pointer-events-none" aria-hidden="true" />
        </div>
      </div>

      <!-- Droite : Hero de bienvenue (largeur réduite) -->
      <div class="lg:col-span-4 xl:col-span-3 flex flex-col justify-center py-2 lg:py-0">
        <span class="text-xs font-bold uppercase tracking-widest text-[#f97316]">
          {{ t('heroBadge') }}
        </span>

        <h1 class="mt-3 text-3xl sm:text-4xl lg:text-3xl xl:text-4xl font-bold leading-tight">
          {{ t('homeTitle') }}
        </h1>

        <p class="mt-4 text-sm sm:text-base opacity-80 leading-relaxed">
          {{ t('homeSubtitle') }}
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2"
            @click="() => scrollToProjects(72)"
          >
            <span>{{ t('visitSite') }}</span>
            <ArrowDown class="w-4 h-4" />
          </button>

          <RouterLink to="/solutions" class="btn btn-outline">
            {{ t('nav.solution') }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Section Selected projects -->
    <SectionBlock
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
        <button type="button" class="btn btn-sm" @click="fetchProjects">{{ t('retry') }}</button>
      </div>

      <!-- Grille des 3 projets terminés aléatoires -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-7">
        <ProjectCard
          v-for="project in projects"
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
      id="why-aria"
      :title="t('whyAriaTitle')"
      :description="t('whyAriaDesc')"
    />

    <!-- Section Our method -->
    <SectionBlock
      id="method"
      :title="t('methodTitle')"
      :description="t('methodDesc')"
    />
  </div>
</template>