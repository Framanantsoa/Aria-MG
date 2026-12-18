<script setup>
   defineProps({
      icon: {
         type: [Object, Function],
         required: true,
      },
      label: {
         type: String,
         required: true,
      },
      value: {
         type: String,
         default: '',
      },
   })
</script>

<template>
   <div class="flex items-start gap-3.5 mb-6">
      <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0 mt-0.5">
         <component :is="icon" class="w-4 h-4" />
      </span>

      <div class="min-w-0">
         <p class="text-xs font-bold uppercase tracking-wider opacity-65">
            {{ label }}
         </p>

         <slot>
            <p class="font-medium mt-0.5">{{ value }}</p>
         </slot>
      </div>
   </div>
</template>
