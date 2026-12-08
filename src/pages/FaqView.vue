<script setup>
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { MessageSquarePlus, HelpCircle } from '@lucide/vue';
import SectionBlock from '../components/SectionBlock.vue';
import { useFaq } from '../composables/useFaq';

const { t } = useI18n();
const { groupedFaq, loading, error, fetchFaq } = useFaq();
</script>

<template>
  <div>
    <SectionBlock
      id="faq-page"
      index="FAQ"
      :title="t('faqPage.pageTitle')"
      :description="t('faqPage.pageDesc')"
      :bordered="false"
    >
      <template #action>
        <RouterLink
          to="/contacts"
          class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2"
        >
          <MessageSquarePlus class="w-4 h-4" />
          <span>{{ t('faqPage.askQuestion') }}</span>
        </RouterLink>
      </template>

      <!-- Chargement -->
      <div v-if="loading" class="space-y-6">
        <div v-for="n in 3" :key="n" class="h-24 rounded-2xl bg-base-200 animate-pulse" />
      </div>

      <!-- Erreur -->
      <div v-else-if="error" role="alert" class="alert alert-error">
        <span>{{ t('error') }} ({{ error }})</span>
        <button type="button" class="btn btn-sm" @click="fetchFaq">{{ t('retry') }}</button>
      </div>

      <!-- Q&A regroupées par catégorie -->
      <div v-else class="space-y-10">
        <div
          v-for="group in groupedFaq"
          :key="group.category"
          class="space-y-4"
        >
          <div class="flex items-center gap-3">
            <h3 class="text-lg sm:text-xl font-bold uppercase tracking-wider text-[#c2410c]">
              {{ group.category }}
            </h3>
            <span class="badge badge-sm bg-[#f97316]/15 text-[#c2410c] border-0 font-mono">
              {{ group.items.length }}
            </span>
          </div>

          <div class="space-y-3">
            <div
              v-for="faq in group.items"
              :key="faq.id"
              class="collapse collapse-arrow rounded-2xl bg-base-100 border border-base-200 hover:border-[#f97316]/50 transition-colors"
            >
              <input type="checkbox" :name="`faq-${faq.id}`" />
              <div class="collapse-title pr-10 py-4 sm:py-5 flex items-start gap-3 sm:gap-4">
                <span
                  class="font-mono text-xs sm:text-sm font-bold px-2.5 py-1 rounded-lg bg-[#f97316]/15 text-[#c2410c] shrink-0 mt-0.5"
                >
                  #{{ faq.number }}
                </span>
                <span class="font-semibold text-base sm:text-lg leading-snug">
                  {{ faq.question }}
                </span>
              </div>
              <div class="collapse-content px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base opacity-80 leading-relaxed border-t border-base-200/60">
                <p class="pt-3">{{ faq.answer }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Rappel en bas de page pour poser une question -->
        <div
          class="mt-12 rounded-3xl bg-base-200/70 border border-base-300/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div class="flex items-start sm:items-center gap-3.5">
            <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0">
              <HelpCircle class="w-5 h-5" />
            </span>
            <div>
              <p class="font-bold text-base sm:text-lg">{{ t('faqPage.stillHaveQuestions') }}</p>
              <p class="text-sm opacity-75">{{ t('faqPage.stillHaveQuestionsDesc') }}</p>
            </div>
          </div>

          <RouterLink
            to="/contacts"
            class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2 shrink-0"
          >
            <MessageSquarePlus class="w-4 h-4" />
            <span>{{ t('faqPage.askQuestion') }}</span>
          </RouterLink>
        </div>
      </div>
    </SectionBlock>
  </div>
</template>
