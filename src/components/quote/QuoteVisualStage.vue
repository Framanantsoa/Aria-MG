<script setup>
import { computed, ref, watch, onBeforeUnmount } from 'vue';

const props = defineProps({
  currentStep: {
    type: Number,
    default: 1,
  },
  totalSteps: {
    type: Number,
    default: 3,
  },
  hasError: {
    type: Boolean,
    default: false,
  },
  submitted: {
    type: Boolean,
    default: false,
  },
  errorTick: {
    type: Number,
    default: 0,
  },
  successTick: {
    type: Number,
    default: 0,
  },
  stepPassTick: {
    type: Number,
    default: 0,
  },
});

const pulseState = ref('idle'); // 'idle' | 'passed' | 'error' | 'done'
let pulseTimer = null;

function triggerPulse(nextState, ms = 1100) {
  pulseState.value = nextState;
  if (pulseTimer) clearTimeout(pulseTimer);
  if (nextState !== 'done') {
    pulseTimer = setTimeout(() => {
      pulseState.value = props.submitted ? 'done' : 'idle';
    }, ms);
  }
}

watch(
  () => props.stepPassTick,
  (val, prev) => {
    if (val && val !== prev && !props.submitted) {
      triggerPulse('passed', 950);
    }
  }
);

watch(
  () => props.errorTick,
  (val, prev) => {
    if (val && val !== prev) {
      triggerPulse('error', 850);
    }
  }
);

watch(
  [() => props.submitted, () => props.successTick],
  ([done, tick]) => {
    if (done && tick) {
      pulseState.value = 'done';
      if (pulseTimer) clearTimeout(pulseTimer);
    } else if (!done && pulseState.value === 'done') {
      pulseState.value = 'idle';
    }
  }
);

const progressRatio = computed(() => {
  if (props.submitted) return 1;
  return Math.min(1, Math.max(0, props.currentStep / props.totalSteps));
});

onBeforeUnmount(() => {
  if (pulseTimer) clearTimeout(pulseTimer);
});
</script>

<template>
  <aside
    aria-hidden="true"
    class="lg:col-span-4 lg:sticky lg:top-24 hidden sm:block"
  >
    <div
      class="relative h-96 lg:h-130 w-full rounded-3xl overflow-hidden border transition-colors duration-300 bg-base-200/35"
      :class="
        pulseState === 'error' || hasError
          ? 'border-error/60 quote-shake'
          : pulseState === 'done'
            ? 'border-emerald-400/60'
            : pulseState === 'passed'
              ? 'border-[#f97316]/75'
              : 'border-[#f97316]/20'
      "
    >
      <!-- Ambient glows -->
      <div
        class="absolute -top-20 -right-16 w-72 h-72 rounded-full blur-3xl transition-all duration-500"
        :class="
          pulseState === 'error' || hasError
            ? 'bg-error/25 scale-110'
            : pulseState === 'done'
              ? 'bg-emerald-500/25 scale-125'
              : 'bg-[#f97316]/22'
        "
      />
      <div
        class="absolute -bottom-24 -left-16 w-80 h-80 rounded-full blur-3xl transition-all duration-500"
        :class="
          pulseState === 'done'
            ? 'bg-emerald-400/20'
            : 'bg-[#9a3412]/25'
        "
      />

      <!-- Digital dot/grid matrix -->
      <div class="quote-grid absolute inset-5 rounded-2xl opacity-45" />

      <!-- SVG circuit traces + data packet -->
      <svg
        viewBox="0 0 400 520"
        fill="none"
        class="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="ariaTrace" x1="0" y1="0" x2="400" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f97316" stop-opacity="0.85" />
            <stop offset="55%" stop-color="#ea580c" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#fb923c" stop-opacity="0.1" />
          </linearGradient>
        </defs>

        <!-- Base circuit bus -->
        <path
          d="M 64 112 H 210 L 252 154 H 336 M 120 265 H 276 L 318 307 V 408 H 170 L 128 366 H 64"
          stroke="currentColor"
          class="text-base-content/15"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- Active signal trace -->
        <path
          d="M 64 112 H 210 L 252 154 H 336 M 120 265 H 276 L 318 307 V 408 H 170 L 128 366 H 64"
          :stroke="
            pulseState === 'error' || hasError
              ? '#ef4444'
              : pulseState === 'done'
                ? '#10b981'
                : 'url(#ariaTrace)'
          "
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="transition-colors duration-300"
          :class="pulseState === 'passed' ? 'quote-trace-surge' : 'quote-trace-flow'"
        />

        <!-- Step nodes (1, 2, 3) -->
        <g transform="translate(64, 112)">
          <circle
            r="16"
            class="transition-all duration-300"
            :fill="currentStep >= 1 || submitted ? '#f97316' : '#2a1810'"
            :fill-opacity="currentStep >= 1 || submitted ? '0.22' : '0.7'"
            :stroke="pulseState === 'error' && currentStep === 1 ? '#ef4444' : '#f97316'"
            stroke-width="2"
          />
          <circle r="5" :fill="pulseState === 'error' && currentStep === 1 ? '#ef4444' : '#fb923c'" />
        </g>

        <g transform="translate(276, 265)">
          <circle
            r="16"
            class="transition-all duration-300"
            :fill="currentStep >= 2 || submitted ? '#f97316' : '#2a1810'"
            :fill-opacity="currentStep >= 2 || submitted ? '0.22' : '0.7'"
            :stroke="pulseState === 'error' && currentStep === 2 ? '#ef4444' : currentStep >= 2 ? '#f97316' : '#78716c'"
            stroke-width="2"
          />
          <circle r="5" :fill="currentStep >= 2 || submitted ? '#fb923c' : '#78716c'" />
        </g>

        <g transform="translate(170, 408)">
          <circle
            r="18"
            class="transition-all duration-300"
            :fill="submitted ? '#10b981' : currentStep >= 3 ? '#f97316' : '#2a1810'"
            fill-opacity="0.25"
            :stroke="
              pulseState === 'error' && currentStep === 3
                ? '#ef4444'
                : submitted
                  ? '#10b981'
                  : currentStep >= 3
                    ? '#f97316'
                    : '#78716c'
            "
            stroke-width="2.2"
          />
          <circle
            r="6"
            :fill="submitted ? '#34d399' : currentStep >= 3 ? '#fb923c' : '#78716c'"
          />
        </g>
      </svg>

      <!-- Layered glass panels representing digitalized blocks -->
      <div
        class="absolute top-12 left-10 right-10 h-24 rounded-2xl border backdrop-blur-xs transition-all duration-500"
        :class="[
          currentStep >= 1 || submitted
            ? 'border-[#f97316]/45 bg-[#362016]/55 translate-y-0 opacity-100'
            : 'border-base-content/10 bg-base-100/20 opacity-60',
          pulseState === 'passed' && currentStep === 2 ? 'ring-2 ring-[#f97316]/60' : '',
        ]"
      >
        <div class="h-full px-5 flex items-center justify-between">
          <span class="h-2.5 w-24 rounded-full bg-[#f97316]/60" />
          <span class="h-2.5 w-2.5 rounded-full bg-[#fb923c] animate-pulse" />
        </div>
      </div>

      <div
        class="absolute top-44 left-14 right-6 h-28 rounded-2xl border backdrop-blur-sm transition-all duration-500"
        :class="[
          currentStep >= 2 || submitted
            ? 'border-[#fb923c]/50 bg-linear-to-r from-[#f97316]/20 to-base-100/20 rotate-1 opacity-100'
            : 'border-base-content/10 bg-base-100/15 -rotate-1 opacity-55',
        ]"
      >
        <div class="h-full p-5 flex flex-col justify-between">
          <div class="flex gap-2">
            <span class="h-2 w-10 rounded-full bg-[#f97316]/70" />
            <span class="h-2 w-6 rounded-full bg-[#fb923c]/45" />
          </div>
          <div class="h-1.5 w-full rounded-full bg-base-content/10 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-500"
              :class="submitted ? 'bg-emerald-400' : 'bg-[#f97316]'"
              :style="{ width: `${Math.round(progressRatio * 100)}%` }"
            />
          </div>
        </div>
      </div>

      <!-- Core status beacon (bottom) -->
      <div class="absolute bottom-10 inset-x-10 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span
            class="h-2 w-16 rounded-full transition-colors duration-300"
            :class="
              pulseState === 'error' || hasError
                ? 'bg-error'
                : pulseState === 'done'
                  ? 'bg-emerald-400'
                  : 'bg-[#f97316]/75'
            "
          />
          <span class="h-2 w-6 rounded-full bg-base-content/20" />
        </div>

        <div class="relative flex items-center justify-center w-12 h-12">
          <span
            v-if="pulseState === 'passed' || pulseState === 'done'"
            class="absolute inset-0 rounded-full animate-ping opacity-45"
            :class="pulseState === 'done' ? 'bg-emerald-400' : 'bg-[#f97316]'"
          />
          <span
            class="relative w-7 h-7 rounded-full border-2 transition-colors duration-300"
            :class="
              pulseState === 'error' || hasError
                ? 'border-error bg-error/30'
                : pulseState === 'done'
                  ? 'border-emerald-400 bg-emerald-400/35'
                  : 'border-[#f97316] bg-[#f97316]/25'
            "
          />
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.quote-grid {
  background-image: radial-gradient(rgb(249 115 22 / 0.35) 1px, transparent 1px);
  background-size: 18px 18px;
}

.quote-trace-flow {
  stroke-dasharray: 14 10;
  animation: quoteDash 10s linear infinite;
}

.quote-trace-surge {
  stroke-dasharray: 28 8;
  animation: quoteDash 1.4s linear infinite;
}

@keyframes quoteDash {
  to {
    stroke-dashoffset: -180;
  }
}

.quote-shake {
  animation: quoteShake 0.42s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
}

@keyframes quoteShake {
  10%, 90% { transform: translateX(-3px); }
  20%, 80% { transform: translateX(5px); }
  30%, 50%, 70% { transform: translateX(-6px); }
  40%, 60% { transform: translateX(6px); }
}
</style>