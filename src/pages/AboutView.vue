<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  Target,
  Eye,
  MapPin,
  Users,
  ArrowRight,
  Sparkles,
  Award,
  Handshake,
  Lightbulb,
  ShieldCheck,
  HeartHandshake,
} from '@lucide/vue';
import SectionBlock from '../components/SectionBlock.vue';

const { t } = useI18n();

const values = computed(() => [
  {
    key: 'creativity',
    label: t('about.values.creativity'),
    icon: Sparkles,
  },
  {
    key: 'excellence',
    label: t('about.values.excellence'),
    icon: Award,
  },
  {
    key: 'proximity',
    label: t('about.values.proximity'),
    icon: Handshake,
  },
  {
    key: 'innovation',
    label: t('about.values.innovation'),
    icon: Lightbulb,
  },
  {
    key: 'transparency',
    label: t('about.values.transparency'),
    icon: ShieldCheck,
  },
  {
    key: 'commitment',
    label: t('about.values.commitment'),
    icon: HeartHandshake,
  },
]);
</script>

<template>
  <div>
    <!-- Section 1 : À propos de nous (Mission & Vision) -->
    <SectionBlock
      id="about-us"
      class="min-h-[55dvh] lg:min-h-[60dvh] flex flex-col justify-center"
      :title="t('about.aboutUsTitle')"
      :description="t('about.aboutUsDesc')"
      index="01"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <!-- Notre mission -->
        <article
          class="card bg-base-100 border border-base-200 hover:border-[#f97316]/50 shadow-sm p-6 sm:p-8 flex flex-col justify-between gap-4 transition-colors"
        >
          <div class="space-y-3">
            <div class="inline-flex items-center gap-2.5 text-[#c2410c]">
              <span class="p-2.5 rounded-xl bg-[#f97316]/10 text-[#f97316]">
                <Target class="w-5 h-5" />
              </span>
              <h3 class="text-lg sm:text-xl font-bold uppercase tracking-wide">
                {{ t('about.missionTitle') }}
              </h3>
            </div>
            <p class="text-sm sm:text-base opacity-80 leading-relaxed">
              {{ t('about.missionDesc') }}
            </p>
          </div>
        </article>

        <!-- Notre vision -->
        <article
          class="card bg-base-100 border border-base-200 hover:border-[#f97316]/50 shadow-sm p-6 sm:p-8 flex flex-col justify-between gap-4 transition-colors"
        >
          <div class="space-y-3">
            <div class="inline-flex items-center gap-2.5 text-[#c2410c]">
              <span class="p-2.5 rounded-xl bg-[#f97316]/10 text-[#f97316]">
                <Eye class="w-5 h-5" />
              </span>
              <h3 class="text-lg sm:text-xl font-bold uppercase tracking-wide">
                {{ t('about.visionTitle') }}
              </h3>
            </div>
            <p class="text-sm sm:text-base opacity-80 leading-relaxed">
              {{ t('about.visionDesc') }}
            </p>
          </div>
        </article>
      </div>
    </SectionBlock>

    <!-- Section 2 : Notre équipe -->
    <SectionBlock
      id="our-team"
      class="min-h-[60dvh] lg:min-h-[65dvh] flex flex-col justify-center"
      :title="t('about.teamTitle')"
      :description="t('about.teamSubtitle')"
      index="02"
    >
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <!-- Texte & infos -->
        <div class="lg:col-span-6 space-y-5">
          <div class="flex flex-wrap items-center gap-2.5">
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#f97316]/15 text-[#c2410c]"
            >
              <MapPin class="w-3.5 h-3.5 text-[#f97316]" />
              {{ t('about.teamLocation') }}
            </span>
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-base-200"
            >
              <Users class="w-3.5 h-3.5 text-[#f97316]" />
              {{ t('about.teamBadge') }}
            </span>
          </div>

          <h3 class="text-2xl sm:text-3xl font-bold leading-snug">
            {{ t('about.teamMotto') }}
          </h3>

          <p class="text-base sm:text-lg opacity-80 leading-relaxed">
            {{ t('about.teamDesc') }}
          </p>

          <div class="pt-2">
            <RouterLink
              to="/contacts"
              class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2"
            >
              <span>{{ t('about.talkToTeam') }}</span>
              <ArrowRight class="w-4 h-4" />
            </RouterLink>
          </div>
        </div>

        <!-- Photo 600x400 -->
        <div class="lg:col-span-6 flex justify-center lg:justify-end">
          <figure
            class="w-full max-w-150 aspect-3/2 rounded-2xl overflow-hidden border border-base-200 bg-base-200 shadow-md"
          >
            <img
              src="/images/team.webp"
              :alt="t('about.teamImageAlt')"
              width="600"
              height="400"
              loading="lazy"
              class="w-full h-full object-cover block"
            />
          </figure>
        </div>
      </div>
    </SectionBlock>

    <!-- Section 3 : Nos valeurs -->
    <SectionBlock
      id="our-values"
      class="min-h-[50dvh] lg:min-h-[58dvh] flex flex-col justify-center"
      :title="t('about.valuesTitle')"
      :description="t('about.valuesDesc')"
      index="03"
    >
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        <div
          v-for="item in values"
          :key="item.key"
          class="card bg-base-100 border border-base-200 hover:border-[#f97316]/60 shadow-sm p-5 sm:p-6 flex flex-row items-center gap-4 transition-all duration-200"
        >
          <span class="p-3 rounded-xl bg-[#f97316]/10 text-[#f97316] shrink-0">
            <component :is="item.icon" class="w-5 h-5" />
          </span>
          <span class="text-base sm:text-lg font-bold tracking-wide">
            {{ item.label }}
          </span>
        </div>
      </div>
    </SectionBlock>

    <!-- Grand espacement + Bloc CTA final -->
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
  </div>
</template>
