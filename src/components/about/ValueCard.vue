<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  icon: {
    type: [Object, Function],
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  imageAlt: {
    type: String,
    default: '',
  },
  delay: {
    type: Number,
    default: 0,
  },
});
</script>

<template>
  <article v-motion :initial="{ opacity: 0, y: 18 }" :visibleOnce="{
    opacity: 1,
    y: 0,
    transition: { duration: 480, delay, ease: 'easeOut' },
  }"
    class="group relative aspect-square w-full overflow-hidden rounded-2xl border border-base-200 hover:border-[#f97316]/60 bg-base-200 shadow-sm transition-colors duration-300">
    <!-- Full 380x380 square image -->
    <img :src="image" :alt="imageAlt || label" width="380" height="380" loading="lazy" decoding="async"
      class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />

    <!-- Bottom gradient scrim for readable text -->
    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 group-hover:opacity-95"
      aria-hidden="true" />

    <!-- Floating bottom-left icon + label -->
    <div
      class="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-center gap-3 text-white transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
      <span
        class="p-2.5 rounded-xl bg-[#f97316]/25 backdrop-blur-xs border border-[#f97316]/40 text-[#fb923c] shrink-0 transition-all duration-300 group-hover:bg-[#f97316] group-hover:border-[#f97316] group-hover:text-white group-hover:scale-105">
        <component :is="icon" class="w-5 h-5" />
      </span>

      <span
        class="text-base sm:text-lg font-bold tracking-wide drop-shadow-xs transition-transform duration-300 ease-out group-hover:translate-x-1">
        {{ label }}
      </span>
    </div>
  </article>
</template>
