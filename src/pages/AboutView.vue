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
import SectionBlock from '../components/shared/SectionBlock.vue';
import ReadyCard from '../components/shared/ReadyCard.vue';
import AboutUsSection from '../components/about/AboutUsSection.vue';
import ValueCard from '../components/about/ValueCard.vue';

const { t } = useI18n();

const values = computed(() => [
  {
    key: 'creativity',
    label: t('about.values.creativity'),
    icon: Sparkles,
    image: '/images/creativity.webp',
  },
  {
    key: 'excellence',
    label: t('about.values.excellence'),
    icon: Award,
    image: '/images/excellence.webp',
  },
  {
    key: 'proximity',
    label: t('about.values.proximity'),
    icon: Handshake,
    image: '/images/proximity.webp',
  },
  {
    key: 'innovation',
    label: t('about.values.innovation'),
    icon: Lightbulb,
    image: '/images/innovation.webp',
  },
  {
    key: 'transparency',
    label: t('about.values.transparency'),
    icon: ShieldCheck,
    image: '/images/transparency.webp',
  },
  {
    key: 'commitment',
    label: t('about.values.commitment'),
    icon: HeartHandshake,
    image: '/images/commitment.webp',
  },
]);
</script>

<template>
  <div>
    <!-- Section 1 : À propos de nous (Mission & Vision) -->
    <AboutUsSection />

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
        <ValueCard
          v-for="(item, idx) in values"
          :key="item.key"
          :label="item.label"
          :icon="item.icon"
          :image="item.image"
          :delay="idx * 70"
        />
      </div>
    </SectionBlock>

    <!-- Grand espacement + Bloc CTA final -->
    <ReadyCard />
  </div>
</template>
