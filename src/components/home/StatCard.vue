<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useElementVisibility } from '@vueuse/core';

const props = defineProps({
   value: {
      type: [String, Number],
      required: true,
   },
   label: {
      type: String,
      required: true,
   },
   highlight: {
      type: Boolean,
      default: false,
   },
   duration: {
      type: Number,
      default: 1200, // ms
   },
});

const cardRef = ref(null);
const isVisible = useElementVisibility(cardRef, { threshold: 0.3 });
const displayedValue = ref(props.value);
const prefersReducedMotion = ref(false);
let frameId = null;

const parsed = computed(() => {
   const raw = String(props.value).trim();
   const match = raw.match(/^([^0-9.-]*)(-?\d+(?:[.,]\d+)?)(.*)$/);
   if (!match) return null;

   const [, prefix, numStr, suffix] = match;
   const separator = numStr.includes(',') ? ',' : '.';
   const decimals = numStr.includes(separator) ? numStr.split(separator)[1].length : 0;
   const target = parseFloat(numStr.replace(',', '.'));

   return { prefix, target, suffix, decimals, separator };
});

function formatNumber(val, { prefix, suffix, decimals, separator }) {
   const formatted = val.toFixed(decimals).replace('.', separator);
   return `${prefix}${formatted}${suffix}`;
}

function startCounting() {
   if (!parsed.value) return;
   if (prefersReducedMotion.value) {
      displayedValue.value = String(props.value);
      return;
   }

   if (frameId !== null) {
      cancelAnimationFrame(frameId);
   }

   const info = parsed.value;
   const startTime = performance.now();

   function tick(now) {
      const progress = Math.min((now - startTime) / props.duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = info.target * eased;

      displayedValue.value =
         progress < 1 ? formatNumber(current, info) : String(props.value);

      if (progress < 1) {
         frameId = requestAnimationFrame(tick);
      } else {
         frameId = null;
      }
   }

   displayedValue.value = formatNumber(0, info);
   frameId = requestAnimationFrame(tick);
}

onMounted(() => {
   prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   if (parsed.value && !prefersReducedMotion.value) {
      displayedValue.value = formatNumber(0, parsed.value);
   }
});

const stopWatch = watch(isVisible, (visible) => {
   if (visible && parsed.value) {
      startCounting();
      stopWatch();
   }
});

onBeforeUnmount(() => {
   stopWatch();
   if (frameId !== null) {
      cancelAnimationFrame(frameId);
   }
});
</script>

<template>
   <div ref="cardRef" v-motion :initial="{ opacity: 0, y: 20 }" :visibleOnce="{
      opacity: 1,
      y: 0,
      transition: { duration: 600, ease: 'easeOut' },
   }"
      class="rounded-2xl bg-base-100 border border-base-200 hover:border-[#f97316]/50 px-6 py-8 sm:py-10 shadow-xs flex flex-col items-center justify-center text-center gap-3 transition-colors">
      <span class="text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums"
         :class="highlight ? 'text-[#c2410c]' : ''">
         {{ displayedValue }}
      </span>
      <span class="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] opacity-75 max-w-44 leading-snug">
         {{ label }}
      </span>
   </div>
</template>
