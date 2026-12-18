<script setup>
defineProps({
  id: {
    type: String,
    default: undefined,
  },
  index: {
    type: String,
    default: undefined,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  bordered: {
    type: Boolean,
    default: true,
  },
  sectionClass: {
    type: String,
    default: '',
  },
});
</script>

<template>
  <section
    :id="id"
    class="w-full scroll-mt-16"
    :class="[bordered ? 'border-b border-base-300/50' : '', sectionClass]"
  >
    <!-- Bandeau d'en-tête pleine largeur (100% viewport) -->
    <div
      class="relative w-full overflow-hidden mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-6 sm:pt-12 sm:pb-8 lg:pt-14 lg:pb-10
       bg-linear-to-br from-[#f97316]/8 via-base-200/60 to-transparent border-y border-[#f97316]/15"
    >
      <!-- Lueur décorative douce en haut à droite -->
      <div
        class="pointer-events-none -top-16 -right-12 w-56 h-56 rounded-full bg-[#f97316]/10 blur-3xl absolute"
        aria-hidden="true"
      />

      <!-- Contenu texte aligné sur la largeur du site -->
      <div class="relative w-full max-w-360 mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-11">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div class="max-w-3xl">
            <div
              v-motion
              :initial="{ opacity: 0, y: 10 }"
              :visibleOnce="{
                opacity: 1,
                y: 0,
                transition: { duration: 450, delay: 40, ease: 'easeOut' },
              }"
              class="flex items-center gap-3"
            >
              <span
                v-if="index"
                class="font-mono text-xs sm:text-sm font-bold tracking-widest px-2.5 py-1 rounded-full bg-[#f97316]/15 text-[#c2410c] dark:text-[#fb923c]"
              >
                {{ index }}
              </span>
              <span class="h-px w-10 bg-linear-to-r from-[#f97316] to-transparent" aria-hidden="true" />
            </div>

            <h2
              v-motion
              :initial="{ opacity: 0, y: 12 }"
              :visibleOnce="{
                opacity: 1,
                y: 0,
                transition: { duration: 500, delay: 130, ease: 'easeOut' },
              }"
              class="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-wider text-[#c2410c] dark:text-[#ea580c]"
            >
              {{ title }}
            </h2>

            <div
              class="mt-3 h-0.5 w-24 rounded-full bg-linear-to-r from-[#f97316] via-[#ea580c]/50 to-transparent"
              aria-hidden="true"
            />

            <p
              v-if="description"
              v-motion
              :initial="{ opacity: 0, y: 12 }"
              :visibleOnce="{
                opacity: 1,
                y: 0,
                transition: { duration: 500, delay: 220, ease: 'easeOut' },
              }"
              class="mt-4 text-sm sm:text-base lg:text-lg text-base-content/80 leading-relaxed"
            >
              {{ description }}
            </p>
          </div>

          <div v-if="$slots.action" class="relative shrink-0 self-start sm:self-auto">
            <slot name="action" />
          </div>
        </div>
      </div>
    </div>

    <!-- Contenu de la section (inchangé, aligné sur max-w-360) -->
    <div
      v-if="$slots.default"
      class="w-full max-w-360 mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14"
    >
      <slot />
    </div>
  </section>
</template>