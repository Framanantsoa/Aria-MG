<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  Building2,
  Server,
  Copyright,
  Scale,
  ArrowRight,
} from '@lucide/vue';
import SectionBlock from '../components/shared/SectionBlock.vue';

const { t } = useI18n();

const editorInfo = computed(() => ({
  name: t('legalNoticePage.items.publisher.name'),
  website: 'https://www.aria-mg.com/',
  email: 'aria.madacom@gmail.com',
  phones: ['+261 32 03 682 18', '+261 34 07 042 09'],
  address: t('legalNoticePage.items.publisher.addressValue'),
}));

const sections = computed(() => [
  {
    id: 'editeur-du-site',
    number: '01',
    icon: Building2,
    title: t('legalNoticePage.items.publisher.title'),
    isPublisher: true,
    body: '',
  },
  {
    id: 'hebergement',
    number: '02',
    icon: Server,
    title: t('legalNoticePage.items.hosting.title'),
    isPublisher: false,
    body: t('legalNoticePage.items.hosting.body'),
  },
  {
    id: 'propriete-intellectuelle',
    number: '03',
    icon: Copyright,
    title: t('legalNoticePage.items.intellectualProperty.title'),
    isPublisher: false,
    body: t('legalNoticePage.items.intellectualProperty.body'),
  },
  {
    id: 'responsabilite',
    number: '04',
    icon: Scale,
    title: t('legalNoticePage.items.liability.title'),
    isPublisher: false,
    body: t('legalNoticePage.items.liability.body'),
  },
]);
</script>

<template>
  <div>
    <SectionBlock
      id="legal-notice-page"
      :title="t('legalNoticePage.pageTitle')"
      :description="t('legalNoticePage.pageDesc')"
      :bordered="false"
    >
      <!-- Sommaire rapide -->
      <nav
        :aria-label="t('legalNoticePage.summaryLabel')"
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

      <!-- Liste des mentions -->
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

            <div class="space-y-2.5 flex-1">
              <h3 class="text-lg sm:text-xl font-bold text-[#c2410c] uppercase tracking-wide">
                {{ item.title }}
              </h3>

              <!-- Détails de l'éditeur du site -->
              <div v-if="item.isPublisher" class="space-y-1.5 text-sm sm:text-base opacity-85 leading-relaxed">
                <p class="font-semibold">{{ editorInfo.name }}</p>
                <p>
                  <span class="font-medium">{{ t('legalNoticePage.items.publisher.websiteLabel') }} :</span>
                  <a
                    :href="editorInfo.website"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ml-1.5 underline underline-offset-4 hover:text-[#f97316]"
                  >
                    {{ editorInfo.website }}
                  </a>
                </p>
                <p>
                  <span class="font-medium">{{ t('legalNoticePage.items.publisher.emailLabel') }} :</span>
                  <a
                    :href="`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(editorInfo.email)}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ml-1.5 underline underline-offset-4 hover:text-[#f97316]"
                  >
                    {{ editorInfo.email }}
                  </a>
                </p>
                <p>
                  <span class="font-medium">{{ t('legalNoticePage.items.publisher.phoneLabel') }} :</span>
                  <span class="ml-1.5 inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                    <template v-for="(phone, idx) in editorInfo.phones" :key="phone">
                      <a
                        :href="`tel:${phone.replace(/\s+/g, '')}`"
                        class="hover:text-[#f97316] transition-colors"
                      >
                        {{ phone }}
                      </a>
                      <span v-if="idx < editorInfo.phones.length - 1" aria-hidden="true">·</span>
                    </template>
                  </span>
                </p>
                <p>
                  <span class="font-medium">{{ t('legalNoticePage.items.publisher.addressLabel') }} :</span>
                  <span class="ml-1.5">{{ editorInfo.address }}</span>
                </p>
              </div>

              <!-- Texte standard des autres sections -->
              <p v-else class="text-sm sm:text-base opacity-85 leading-relaxed">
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
          <p class="font-bold text-base sm:text-lg">{{ t('legalNoticePage.questionTitle') }}</p>
          <p class="text-sm opacity-75">{{ t('legalNoticePage.questionDesc') }}</p>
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
