<script setup>
import { ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { ChevronLeft, ChevronRight } from '@lucide/vue';
import SectionBlock from '../components/SectionBlock.vue';
import ProjectCard from '../components/ProjectCard.vue';
import { useProjects, PROJECTS_PER_PAGE } from '../composables/useProjects';

const { t } = useI18n();

const {
  paginatedProjects,
  currentPage,
  totalPages,
  totalItems,
  loading,
  error,
  fetchProjects,
  goToPage,
  nextPage,
  prevPage,
} = useProjects({ pageSize: PROJECTS_PER_PAGE });

const gridTopRef = ref(null);

watch(currentPage, () => {
  const el = gridTopRef.value;
  if (!el) return;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const y = el.getBoundingClientRect().top + window.scrollY - 112;
  window.scrollTo({
    top: Math.max(0, y),
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
});
</script>

<template>
  <div>
    <SectionBlock
      id="projects-page"
      :title="t('projectsPage.pageTitle')"
      :description="t('projectsPage.pageDesc')"
      :bordered="false"
    >
      <div ref="gridTopRef" class="scroll-mt-28">
        <!-- Compteur global -->
        <div v-if="!loading && !error && totalItems > 0" class="mb-6 flex items-center justify-between text-xs sm:text-sm opacity-75">
          <span>
            {{ t('projectsPage.totalLabel', { count: totalItems }) }}
          </span>
          <span class="font-mono">
            {{ currentPage }} / {{ totalPages }}
          </span>
        </div>

        <!-- Chargement : 12 squelettes (3 colonnes x 4 lignes sur lg) -->
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <div
            v-for="n in PROJECTS_PER_PAGE"
            :key="n"
            class="card bg-base-200 min-h-116 animate-pulse rounded-2xl"
          />
        </div>

        <!-- Erreur -->
        <div v-else-if="error" role="alert" class="alert alert-error">
          <span>{{ t('error') }} ({{ error }})</span>
          <button type="button" class="btn btn-sm" @click="fetchProjects">{{ t('retry') }}</button>
        </div>

        <!-- Aucun projet -->
        <div v-else-if="paginatedProjects.length === 0" class="rounded-2xl bg-base-200/60 p-8 text-center">
          <p class="text-sm sm:text-base opacity-80">{{ t('projectsPage.empty') }}</p>
        </div>

        <!-- Grille 3 colonnes x 4 lignes (12 projets max par page) -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <ProjectCard
            v-for="project in paginatedProjects"
            :key="project.id"
            :project="project"
          />
        </div>

        <!-- Barre de pagination -->
        <nav
          v-if="!loading && !error && totalPages > 1"
          :aria-label="t('projectsPage.paginationLabel')"
          class="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            class="btn btn-sm sm:btn-md btn-outline gap-1.5"
            :disabled="currentPage <= 1"
            @click="prevPage"
          >
            <ChevronLeft class="w-4 h-4" />
            <span>{{ t('projectsPage.prev') }}</span>
          </button>

          <div class="join">
            <button
              v-for="page in totalPages"
              :key="page"
              type="button"
              class="join-item btn btn-sm sm:btn-md font-mono"
              :class="
                page === currentPage
                  ? 'bg-[#f97316] hover:bg-[#ea580c] text-white border-[#f97316]'
                  : 'btn-outline'
              "
              :aria-current="page === currentPage ? 'page' : undefined"
              @click="goToPage(page)"
            >
              {{ page }}
            </button>
          </div>

          <button
            type="button"
            class="btn btn-sm sm:btn-md btn-outline gap-1.5"
            :disabled="currentPage >= totalPages"
            @click="nextPage"
          >
            <span>{{ t('projectsPage.next') }}</span>
            <ChevronRight class="w-4 h-4" />
          </button>
        </nav>
      </div>
    </SectionBlock>
  </div>
</template>
