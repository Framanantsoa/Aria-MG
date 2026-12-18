<script setup>
defineProps({
   client: {
      type: Object,
      required: true,
   },
   isSpotlight: {
      type: Boolean,
      default: false,
   },
   decorative: {
      type: Boolean,
      default: false,
   },
});
</script>

<template>
   <div 
      :tabindex="decorative ? undefined : 0" 
      :aria-hidden="decorative ? 'true' : undefined"
      class="client-card w-48 sm:w-56 h-24 sm:h-28 shrink-0 rounded-2xl border px-5 flex items-center justify-center transition-all duration-300 focus:outline-none"
      :class="isSpotlight
            ? 'bg-[#362016] border-[#f97316]/55 scale-105 shadow-md opacity-100 z-2'
            : 'bg-[#2A1810] border-[#42281c] scale-95 opacity-85'
         ">
      <img :src="client.logo" :alt="decorative ? '' : client.name" loading="lazy" decoding="async"
         class="max-h-14 sm:max-h-16 w-auto max-w-full object-contain select-none" />
   </div>
</template>
