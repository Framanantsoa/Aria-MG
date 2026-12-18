<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import SectionBlock from '../components/shared/SectionBlock.vue';
import ContactInfoCard from '../components/contacts/ContactInfoCard.vue';
import ContactFormCard from '../components/contacts/ContactFormCard.vue';

const { t } = useI18n();

const locationPhotos = computed(() => [
  {
    id: 'cathedrale',
    src: '/images/antsirabe-cathedrale.webp',
    alt: t('contact.location.cathedraleAlt'),
    caption: t('contact.location.cathedraleCaption'),
    positionClass: 'object-top',
    height: 810,
  },
  {
    id: 'gare',
    src: '/images/antsirabe-gare.webp',
    alt: t('contact.location.gareAlt'),
    caption: t('contact.location.gareCaption'),
    positionClass: 'object-center',
    height: 720,
  },
]);
</script>

<template>
  <div>
    <SectionBlock
      id="contact-page"
      :title="t('contact.pageTitle')"
      :description="t('contact.pageDesc')"
      :bordered="false"
    >
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <ContactInfoCard class="lg:col-span-5 h-full" />

        <ContactFormCard class="lg:col-span-7 h-full" />
      </div>
    </SectionBlock>

    <!-- Ancrage local : Antsirabe -->
    <section
      aria-labelledby="contact-location-title"
      class="w-full border-t border-base-200 bg-base-200/40 py-14 sm:py-16 lg:py-20"
    >
      <div class="max-w-360 mx-auto px-4 sm:px-6 lg:px-10 space-y-8 sm:space-y-10">
        <!-- En-tête de séparation -->
        <div class="max-w-2xl space-y-2.5">
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#c2410c]">
            {{ t('contact.location.eyebrow') }}
          </p>
          <h2
            id="contact-location-title"
            class="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight"
          >
            {{ t('contact.location.title') }}
          </h2>
          <p class="text-sm sm:text-base opacity-75 leading-relaxed">
            {{ t('contact.location.description') }}
          </p>
        </div>

        <!-- Grille des deux photos (ratio 3:2 harmonisé) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <figure
            v-for="(photo, idx) in locationPhotos"
            :key="photo.id"
            v-motion
            :initial="{ opacity: 0, y: 18 }"
            :visibleOnce="{
              opacity: 1,
              y: 0,
              transition: { duration: 500, delay: idx * 100, ease: 'easeOut' },
            }"
            class="group relative w-full aspect-3/2 overflow-hidden rounded-3xl border border-base-200 bg-base-200 shadow-sm"
          >
            <img
              :src="photo.src"
              :alt="photo.alt"
              width="1080"
              :height="photo.height"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-105"
              :class="photo.positionClass"
            />

            <div
              class="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/60 via-black/15 to-transparent"
              aria-hidden="true"
            />

            <figcaption
              class="absolute bottom-4 left-5 sm:bottom-5 sm:left-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white/95 drop-shadow-xs"
            >
              {{ photo.caption }}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  </div>
</template>