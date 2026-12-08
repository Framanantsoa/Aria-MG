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
    required: true,
  },
  bordered: {
    type: Boolean,
    default: true,
  },
});
</script>

<template>
  <section
    :id="id"
    class="max-w-360 mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 scroll-mt-16"
    :class="bordered ? 'border-b border-base-300/50' : ''"
  >
    <!-- En-tête éditorial avec halo subtil, filet dégradé et repère numérique optionnel -->
    <div
      class="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#f97316]/8 via-base-200/60 to-transparent border border-[#f97316]/15 px-6 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-11 mb-9 lg:mb-11"
    >
      <!-- Lueur décorative douce en haut à droite -->
      <div
        class="pointer-events-none -top-16 -right-12 w-56 h-56 rounded-full bg-[#f97316]/10 blur-3xl absolute"
        aria-hidden="true"
      />

      <div class="relative flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div class="max-w-3xl">
          <div class="flex items-center gap-3">
            <span
              v-if="index"
              class="font-mono text-xs sm:text-sm font-bold tracking-widest px-2.5 py-1 rounded-full bg-[#f97316]/15 text-[#c2410c] dark:text-[#fb923c]"
            >
              {{ index }}
            </span>
            <span class="h-px w-10 bg-linear-to-r from-[#f97316] to-transparent" aria-hidden="true" />
          </div>

          <h2
            class="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-wider text-[#c2410c] dark:text-[#ea580c]"
          >
            {{ title }}
          </h2>

          <div
            class="mt-3 h-0.5 w-24 rounded-full bg-linear-to-r from-[#f97316] via-[#ea580c]/50 to-transparent"
            aria-hidden="true"
          />

          <p class="mt-4 text-sm sm:text-base lg:text-lg text-base-content/80 leading-relaxed">
            {{ description }}
          </p>
        </div>

        <div v-if="$slots.action" class="relative shrink-0 self-start sm:self-auto">
          <slot name="action" />
        </div>
      </div>
    </div>

    <!-- Contenu de la section -->
    <div v-if="$slots.default">
      <slot />
    </div>
  </section>
</template>