<script setup>
defineProps({
  icon: {
    type: [Object, Function],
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
});
</script>

<template>
  <article class="space-y-3">
    <div class="inline-flex items-center gap-2.5 text-[#c2410c]">
      <span class="p-2.5 rounded-xl bg-[#f97316]/10 text-[#f97316] shrink-0">
        <component :is="icon" class="w-5 h-5" />
      </span>
      <h3 class="text-lg sm:text-xl font-bold uppercase tracking-wide">
        {{ title }}
      </h3>
    </div>

    <p class="text-sm sm:text-base opacity-80 leading-relaxed">
      {{ description }}
    </p>
  </article>
</template>
