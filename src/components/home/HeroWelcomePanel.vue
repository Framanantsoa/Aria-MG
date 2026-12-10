<script setup>
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ArrowDown } from '@lucide/vue';

const emit = defineEmits(['explore']);

const { t } = useI18n();
</script>

<template>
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
            <button type="button"
             class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2"
             @click="emit('explore')"
            >
                <span>{{ t('visitSite') }}</span>
                <ArrowDown class="w-4 h-4" />
            </button>

            <RouterLink to="/solutions" class="btn btn-outline">
                {{ t('nav.solution') }}
            </RouterLink>
        </div>
    </div>
</template>
