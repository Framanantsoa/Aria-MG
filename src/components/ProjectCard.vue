<script setup>
import { ExternalLink } from '@lucide/vue';
import { useI18n } from 'vue-i18n';

defineProps({
  project: {
    type: Object,
    required: true,
  },
});

const { t } = useI18n();
</script>

<template>
  <article
    class="group card min-h-116 bg-base-100 border border-base-200 hover:border-[#f97316]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
  >
    <figure v-if="project.image" class="h-56 bg-base-200 overflow-hidden shrink-0">
      <img
        :src="project.image"
        :alt="project.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
    </figure>

    <div class="card-body p-6 flex-1 flex flex-col gap-3">
      <div class="flex items-start justify-between gap-3">
        <h3 class="card-title text-xl leading-snug">
          {{ project.title }}
        </h3>
        <span
          class="badge badge-sm shrink-0 mt-0.5"
          :class="
            project.status === 'COMPLETED'
              ? 'badge-success badge-outline'
              : 'badge-warning badge-outline'
          "
        >
          {{ project.status === 'COMPLETED' ? t('statusDone') : t('statusProgress') }}
        </span>
      </div>

      <p class="text-sm opacity-80 line-clamp-4 leading-relaxed">
        {{ project.description }}
      </p>

      <div v-if="project.caseStudyServices?.length" class="flex flex-wrap gap-1.5 pt-1">
        <span
          v-for="service in project.caseStudyServices"
          :key="service"
          class="badge badge-ghost badge-xs px-2.5 py-2.5"
        >
          {{ service }}
        </span>
      </div>

      <div class="card-actions justify-end mt-auto pt-5 border-t border-base-200/60">
        <a
          v-if="project.url"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-secondary btn-sm gap-1.5"
        >
          <span>{{ t('visitSite') }}</span>
          <ExternalLink class="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  </article>
</template>