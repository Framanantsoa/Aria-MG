<script setup>
defineProps({
   code: {
      type: String,
      required: true,
   },
   title: {
      type: String,
      required: true,
   },
   description: {
      type: String,
      required: true,
   },
   accent: {
      type: String,
      default: 'primary',
   },
   delayIndex: {
      type: Number,
      default: 0,
   },
});
</script>

<template>
   <article v-motion :initial="{ opacity: 0, y: 24 }" :visible="{
      opacity: 1,
      y: 0,
      transition: {
         duration: 850,
         delay: Math.min(delayIndex * 120, 480),
         ease: 'easeOut',
      },
   }"
      class="group relative overflow-hidden rounded-2xl bg-base-100 border border-base-200 hover:border-[#f97316]/50 p-6 sm:p-7 shadow-xs hover:shadow-md flex flex-col gap-3 transition-[border-color,box-shadow] duration-300">
      <span aria-hidden="true" class="absolute inset-x-0 top-0 h-1"
         :class="accent === 'secondary' ? 'bg-secondary' : 'bg-[#c2410c]'" />
      <span class="font-mono text-xs sm:text-sm tracking-widest text-[#c2410c] dark:text-[#fb923c]">
         {{ code }}
      </span>
      <h3 class="text-lg sm:text-xl font-bold leading-snug">
         {{ title }}
      </h3>
      <p class="text-sm leading-relaxed opacity-80">
         {{ description }}
      </p>
   </article>
</template>
