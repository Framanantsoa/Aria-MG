<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  Database,
  ShieldCheck,
  Clock,
  UserCheck,
  Cookie,
  ArrowRight,
} from '@lucide/vue';
import SectionBlock from '../components/shared/SectionBlock.vue';

const { t } = useI18n();

const sections = computed(() => [
  {
    id: 'collected-data',
    number: '01',
    icon: Database,
    title: t('privacyPage.items.collectedData.title'),
    body: t('privacyPage.items.collectedData.body'),
  },
  {
    id: 'use-of-data',
    number: '02',
    icon: ShieldCheck,
    title: t('privacyPage.items.useOfData.title'),
    body: t('privacyPage.items.useOfData.body'),
  },
  {
    id: 'retention',
    number: '03',
    icon: Clock,
    title: t('privacyPage.items.retention.title'),
    body: t('privacyPage.items.retention.body'),
  },
  {
    id: 'your-rights',
    number: '04',
    icon: UserCheck,
    title: t('privacyPage.items.yourRights.title'),
    body: t('privacyPage.items.yourRights.body'),
  },
  {
    id: 'cookies',
    number: '05',
    icon: Cookie,
    title: t('privacyPage.items.cookies.title'),
    body: t('privacyPage.items.cookies.body'),
  },
]);
</script>

<template>
  <div>
    <SectionBlock
      id="privacy-page"
      :title="t('privacyPage.pageTitle')"
      :description="t('privacyPage.pageDesc')"
      :bordered="false"
    >
      <!-- Sommaire rapide -->
      <nav
        :aria-label="t('privacyPage.summaryLabel')"
        class="mb-8 flex flex-wrap gap-2"
      >
        <a
          v-for="item in sections"
          :key="item.id"
          :href="`#${item.id}`"
          class="btn btn-xs sm:btn-sm btn-outline hover:border-[#f97316] hover:bg-[#f97316] hover:text-white transition-colors"
        >
          <span class="font-mono text-xs opacity-75">{{ item.number }}.</span>
          <span>{{ item.title }}</span>
        </a>
      </nav>

      <!-- Liste des sections -->
      <div class="space-y-5">
        <article
          v-for="item in sections"
          :key="item.id"
          :id="item.id"
          class="scroll-mt-28 rounded-2xl bg-base-100 border border-base-200 hover:border-[#f97316]/40 shadow-xs p-6 sm:p-8 transition-colors"
        >
          <div class="flex items-start gap-4">
            <div class="flex items-center gap-2.5 shrink-0 mt-0.5">
              <span
                class="font-mono text-xs sm:text-sm font-bold px-2.5 py-1 rounded-lg bg-[#f97316]/15 text-[#c2410c]"
              >
                {{ item.number }}
              </span>
              <span class="p-2.5 rounded-xl bg-[#f97316]/10 text-[#f97316] hidden sm:inline-flex">
                <component :is="item.icon" class="w-4 h-4" />
              </span>
            </div>

            <div class="space-y-2.5">
              <h3 class="text-lg sm:text-xl font-bold text-[#c2410c] uppercase tracking-wide">
                {{ item.title }}
              </h3>
              <p class="text-sm sm:text-base opacity-85 leading-relaxed">
                {{ item.body }}
              </p>
            </div>
          </div>
        </article>
      </div>

      <!-- Bloc contact en bas -->
      <div
        class="mt-12 rounded-3xl bg-base-200/70 border border-base-300/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <p class="font-bold text-base sm:text-lg">{{ t('privacyPage.questionTitle') }}</p>
          <p class="text-sm opacity-75">{{ t('privacyPage.questionDesc') }}</p>
        </div>

        <RouterLink
          to="/contacts"
          class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2 shrink-0"
        >
          <span>{{ t('about.ctaContact') }}</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>
    </SectionBlock>
  </div>
</template>
