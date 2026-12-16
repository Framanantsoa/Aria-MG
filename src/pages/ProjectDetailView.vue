<script setup>
import { computed, watch } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useHead } from '@unhead/vue';
import {
  ArrowLeft,
  ExternalLink,
  Building2,
  Clock,
  Target,
  CheckCircle2,
  AlertCircle,
  Compass,
  TrendingUp,
  Layers,
  Wrench,
  MessageSquarePlus,
} from '@lucide/vue';
import SectionBlock from '../components/shared/SectionBlock.vue';
import { useProjectsStore } from '../stores/projects';

const route = useRoute();
const { t, locale } = useI18n();
const store = useProjectsStore();

const slug = computed(() => String(route.params.slug || ''));
const project = computed(() => store.getProjectBySlug(slug.value, locale.value));

const isLoading = computed(
  () => Boolean(store.detailLoadingBySlug[slug.value]) && !project.value
);

const isTranslating = computed(
  () => locale.value === 'en' && Boolean(store.detailTranslatingBySlug[slug.value])
);

const error = computed(() =>
  !project.value ? store.detailErrorBySlug[slug.value] : null
);

const backToListTarget = computed(() =>
  route.query.page
    ? { path: '/realisations', query: { page: String(route.query.page) } }
    : '/realisations'
);

watch(
  [slug, locale],
  ([nextSlug, nextLocale]) => {
    if (nextSlug) {
      store.ensureProjectBySlug(nextSlug, { locale: nextLocale });
    }
  },
  { immediate: true }
);

function reloadProject() {
  if (slug.value) {
    store.ensureProjectBySlug(slug.value, {
      locale: locale.value,
      force: true,
    });
  }
}

useHead({
  title: computed(() =>
    project.value?.title
      ? `${project.value.title} — ARIA`
      : `${t('projectDetail.fallbackTitle')} — ARIA`
  ),
  meta: [
    {
      name: 'description',
      content: computed(
        () =>
          project.value?.caseStudyExcerpt ||
          project.value?.description ||
          t('projectsPage.pageDesc')
      ),
    },
  ],
});
</script>

<template>
  <div>
    <SectionBlock
     :title="t('projectDetail.fallbackTitle')"
     id="project-detail-page"
     :bordered="false"
    >
      <!-- Barre supérieure : Retour + badge traduction -->
      <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
        <RouterLink :to="backToListTarget" class="btn btn-ghost btn-sm gap-2 -ml-2">
            <ArrowLeft class="w-4 h-4" />
            <span>{{ t('projectDetail.backToProjects') }}</span>
        </RouterLink>

        <span
          v-if="isTranslating"
          class="badge badge-sm bg-[#f97316]/15 text-[#c2410c] border-0 gap-2 py-3 px-3"
        >
          <span class="loading loading-spinner loading-xs" />
          <span>{{ t('projectDetail.translating') }}</span>
        </span>
      </div>

      <!-- État de chargement (visite directe à froid) -->
      <div v-if="isLoading" class="space-y-8">
        <div class="h-10 w-2/3 rounded-xl bg-base-200 animate-pulse" />
        <div class="h-80 sm:h-104 rounded-3xl bg-base-200 animate-pulse" />
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 h-64 rounded-2xl bg-base-200 animate-pulse" />
          <div class="h-64 rounded-2xl bg-base-200 animate-pulse" />
        </div>
      </div>

      <!-- Erreur / Projet introuvable -->
      <div v-else-if="error || !project" class="space-y-4">
        <div role="alert" class="alert alert-error">
          <span>{{ error ? `${t('error')} (${error})` : t('projectDetail.notFound') }}</span>
          <button
            v-if="error"
            type="button"
            class="btn btn-sm"
            @click="reloadProject"
          >
            {{ t('retry') }}
          </button>
        </div>

        <RouterLink to="/realisations" class="btn btn-outline btn-sm gap-2">
          <ArrowLeft class="w-4 h-4" />
          <span>{{ t('projectDetail.backToProjects') }}</span>
        </RouterLink>
      </div>

      <!-- Contenu complet du projet -->
      <article v-else class="space-y-12">
        <!-- En-tête : Statut, Titre, Accroche & CTA -->
        <header class="space-y-5">
          <div class="flex flex-wrap items-center gap-3">
            <span
              class="badge badge-md font-medium"
              :class="
                project.status === 'COMPLETED'
                  ? 'badge-success badge-outline'
                  : 'badge-warning badge-outline'
              "
            >
              {{ project.status === 'COMPLETED' ? t('statusDone') : t('statusProgress') }}
            </span>

            <span
              v-if="project.client"
              class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium opacity-75"
            >
              <Building2 class="w-4 h-4 text-[#f97316]" />
              <span>{{ project.client }}</span>
            </span>

            <span
              v-if="project.duration"
              class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium opacity-75"
            >
              <Clock class="w-4 h-4 text-[#f97316]" />
              <span>{{ project.duration }}</span>
            </span>
          </div>

          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div class="space-y-3 max-w-3xl">
              <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {{ project.title }}
              </h1>
              <p class="text-base sm:text-lg opacity-80 leading-relaxed">
                {{ project.caseStudyExcerpt || project.description }}
              </p>
            </div>

            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2 shrink-0 self-start lg:self-end"
            >
              <span>{{ t('visitSite') }}</span>
              <ExternalLink class="w-4 h-4" />
            </a>
          </div>
        </header>

        <!-- Visuel principal -->
        <figure
          v-if="project.image"
          class="rounded-3xl overflow-hidden bg-base-200 border border-base-200 shadow-lg max-h-136"
        >
          <img
            :src="project.image"
            :alt="project.title"
            class="w-full h-full object-cover"
          />
        </figure>

        <!-- Grille principale : Contexte + Fiche synthétique -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <!-- Colonne gauche (2/3) : Présentation, Objectif, Défi & Approche -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Présentation détaillée -->
            <section
              v-if="project.fullDescription || project.description"
              class="rounded-2xl bg-base-100 border border-base-200 p-6 sm:p-8 space-y-3"
            >
              <h2 class="text-lg sm:text-xl font-bold">
                {{ t('projectDetail.overviewTitle') }}
              </h2>
              <p class="text-sm sm:text-base opacity-85 leading-relaxed whitespace-pre-line">
                {{ project.fullDescription || project.description }}
              </p>
            </section>

            <!-- Objectif -->
            <section
              v-if="project.objective"
              class="rounded-2xl bg-[#f97316]/8 border border-[#f97316]/25 p-6 sm:p-7 flex items-start gap-4"
            >
              <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#c2410c] shrink-0 mt-0.5">
                <Target class="w-5 h-5" />
              </span>
              <div class="space-y-1.5">
                <h2 class="text-base sm:text-lg font-bold text-[#c2410c]">
                  {{ t('projectDetail.objectiveTitle') }}
                </h2>
                <p class="text-sm sm:text-base opacity-85 leading-relaxed">
                  {{ project.objective }}
                </p>
              </div>
            </section>

            <!-- Étude de cas : Défi & Approche -->
            <div
              v-if="project.caseStudyChallenge || project.caseStudyApproach"
              class="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <section
                v-if="project.caseStudyChallenge"
                class="rounded-2xl bg-base-100 border border-base-200 p-6 space-y-3"
              >
                <div class="flex items-center gap-2.5 text-[#c2410c]">
                  <AlertCircle class="w-5 h-5 shrink-0" />
                  <h2 class="text-base sm:text-lg font-bold">
                    {{ t('projectDetail.challengeTitle') }}
                  </h2>
                </div>
                <p class="text-sm sm:text-base opacity-80 leading-relaxed">
                  {{ project.caseStudyChallenge }}
                </p>
              </section>

              <section
                v-if="project.caseStudyApproach"
                class="rounded-2xl bg-base-100 border border-base-200 p-6 space-y-3"
              >
                <div class="flex items-center gap-2.5 text-[#c2410c]">
                  <Compass class="w-5 h-5 shrink-0" />
                  <h2 class="text-base sm:text-lg font-bold">
                    {{ t('projectDetail.approachTitle') }}
                  </h2>
                </div>
                <p class="text-sm sm:text-base opacity-80 leading-relaxed">
                  {{ project.caseStudyApproach }}
                </p>
              </section>
            </div>

            <!-- Objectifs opérationnels & Solutions mises en œuvre -->
            <div
              v-if="project.goals?.length || project.solutions?.length"
              class="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <section
                v-if="project.goals?.length"
                class="rounded-2xl bg-base-100 border border-base-200 p-6 space-y-4"
              >
                <h2 class="text-base sm:text-lg font-bold">
                  {{ t('projectDetail.goalsTitle') }}
                </h2>
                <ul class="space-y-3">
                  <li
                    v-for="(goal, idx) in project.goals"
                    :key="idx"
                    class="flex items-start gap-2.5 text-sm sm:text-base opacity-85 leading-snug"
                  >
                    <CheckCircle2 class="w-4 h-4 text-[#f97316] shrink-0 mt-1" />
                    <span>{{ goal }}</span>
                  </li>
                </ul>
              </section>

              <section
                v-if="project.solutions?.length"
                class="rounded-2xl bg-base-100 border border-base-200 p-6 space-y-4"
              >
                <h2 class="text-base sm:text-lg font-bold">
                  {{ t('projectDetail.solutionsTitle') }}
                </h2>
                <ul class="space-y-3">
                  <li
                    v-for="(solution, idx) in project.solutions"
                    :key="idx"
                    class="flex items-start gap-2.5 text-sm sm:text-base opacity-85 leading-snug"
                  >
                    <Wrench class="w-4 h-4 text-[#f97316] shrink-0 mt-1" />
                    <span>{{ solution }}</span>
                  </li>
                </ul>
              </section>
            </div>

            <!-- Résultats clés -->
            <section
              v-if="project.caseStudyResults?.length"
              class="rounded-2xl bg-base-200/60 border border-base-300/70 p-6 sm:p-8 space-y-4"
            >
              <div class="flex items-center gap-2.5">
                <TrendingUp class="w-5 h-5 text-[#f97316]" />
                <h2 class="text-lg sm:text-xl font-bold">
                  {{ t('projectDetail.resultsTitle') }}
                </h2>
              </div>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <li
                  v-for="(result, idx) in project.caseStudyResults"
                  :key="idx"
                  class="rounded-xl bg-base-100 border border-base-200 p-4 flex items-start gap-3 text-sm sm:text-base leading-snug"
                >
                  <CheckCircle2 class="w-4 h-4 text-success shrink-0 mt-1" />
                  <span class="opacity-90">{{ result }}</span>
                </li>
              </ul>
            </section>
          </div>

          <!-- Colonne droite (1/3) : Fiche technique, Services & Stack -->
          <aside class="space-y-6 lg:sticky lg:top-28">
            <div class="rounded-2xl bg-base-100 border border-base-200 p-6 space-y-5">
              <h2 class="text-base sm:text-lg font-bold border-b border-base-200 pb-3">
                {{ t('projectDetail.metaTitle') }}
              </h2>

              <dl class="space-y-4 text-sm">
                <div v-if="project.client">
                  <dt class="opacity-60 text-xs uppercase tracking-wider font-semibold">
                    {{ t('projectDetail.clientLabel') }}
                  </dt>
                  <dd class="font-semibold mt-0.5">{{ project.client }}</dd>
                </div>

                <div>
                  <dt class="opacity-60 text-xs uppercase tracking-wider font-semibold">
                    {{ t('projectDetail.statusLabel') }}
                  </dt>
                  <dd class="mt-1">
                    <span
                      class="badge badge-sm"
                      :class="
                        project.status === 'COMPLETED'
                          ? 'badge-success badge-outline'
                          : 'badge-warning badge-outline'
                      "
                    >
                      {{ project.status === 'COMPLETED' ? t('statusDone') : t('statusProgress') }}
                    </span>
                  </dd>
                </div>

                <div v-if="project.duration">
                  <dt class="opacity-60 text-xs uppercase tracking-wider font-semibold">
                    {{ t('projectDetail.durationLabel') }}
                  </dt>
                  <dd class="font-semibold mt-0.5">{{ project.duration }}</dd>
                </div>

                <div v-if="project.caseStudyServices?.length">
                  <dt class="opacity-60 text-xs uppercase tracking-wider font-semibold mb-2 flex items-center gap-1.5">
                    <Layers class="w-3.5 h-3.5 text-[#f97316]" />
                    <span>{{ t('projectDetail.servicesLabel') }}</span>
                  </dt>
                  <dd class="flex flex-wrap gap-1.5">
                    <span
                      v-for="service in project.caseStudyServices"
                      :key="service"
                      class="badge badge-sm bg-[#f97316]/12 text-[#c2410c] border-0 py-2.5"
                    >
                      {{ service }}
                    </span>
                  </dd>
                </div>

                <div v-if="project.technologies?.length">
                  <dt class="opacity-60 text-xs uppercase tracking-wider font-semibold mb-2">
                    {{ t('projectDetail.technologiesLabel') }}
                  </dt>
                  <dd class="flex flex-wrap gap-1.5">
                    <span
                      v-for="tech in project.technologies"
                      :key="tech"
                      class="badge badge-ghost badge-sm px-2.5 py-2.5"
                    >
                      {{ tech }}
                    </span>
                  </dd>
                </div>
              </dl>

              <div v-if="project.url" class="pt-2 border-t border-base-200">
                <a
                  :href="project.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 btn-sm w-full gap-2"
                >
                  <span>{{ t('visitSite') }}</span>
                  <ExternalLink class="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        <!-- Bannière CTA bas de page -->
        <div
          class="rounded-3xl bg-base-200/70 border border-base-300/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div class="space-y-1">
            <p class="font-bold text-base sm:text-lg">
              {{ t('projectDetail.ctaTitle') }}
            </p>
            <p class="text-sm opacity-75">
              {{ t('projectDetail.ctaDesc') }}
            </p>
          </div>

          <RouterLink
            to="/contacts"
            class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2 shrink-0"
          >
            <MessageSquarePlus class="w-4 h-4" />
            <span>{{ t('projectDetail.ctaButton') }}</span>
          </RouterLink>
        </div>
      </article>
    </SectionBlock>
  </div>
</template>
