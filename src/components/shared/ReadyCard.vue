<script setup lang="ts">
import { ArrowRight } from '@lucide/vue';
import { useI18n } from 'vue-i18n';
import { RouterLink } from 'vue-router';

const { t } = useI18n();

</script>

<template>
    <section class="max-w-360 mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-24 lg:pt-32 lg:pb-32">
      <div
        class="rounded-3xl border border-[#f97316]/30 bg-base-200/60 px-6 py-12 sm:px-12 sm:py-16 text-center shadow-sm"
      >
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold max-w-2xl mx-auto leading-tight">
          {{ t('about.ctaTitle') }}
        </h2>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <RouterLink
            to="/devis"
            class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2"
          >
            <span>{{ t('about.ctaQuote') }}</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>

          <RouterLink to="/contacts" class="btn btn-outline">
            {{ t('about.ctaContact') }}
          </RouterLink>
        </div>
      </div>
    </section>
</template>
