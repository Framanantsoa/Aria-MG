<script setup>
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import PartnerLogoCard from './PartnerLogoCard.vue';

const props = defineProps({
  clients: {
    type: Array,
    required: true,
  },
  paused: {
    type: Boolean,
    default: false,
  },
  speedPxPerSec: {
    type: Number,
    default: 42,
  },
});

const emit = defineEmits(['update:paused']);

const stageRef = ref(null);
const trackRef = ref(null);
const cardRefs = ref([]);
const spotlightIndex = ref(-1);

let rafId = null;
let lastTime = 0;
let isHoveredOrFocused = false;
let isDragging = false;
let dragStartX = 0;
let dragStartScrollLeft = 0;

function setCardRef(index, el) {
  cardRefs.value[index] = el?.$el ?? el ?? null;
}

function updateSpotlight() {
  const stage = stageRef.value;
  if (!stage) return;

  const stageRect = stage.getBoundingClientRect();
  const stageCenter = stageRect.left + stageRect.width / 2;

  let closestIdx = -1;
  let closestDist = Infinity;

  cardRefs.value.forEach((el, idx) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cardCenter = rect.left + rect.width / 2;
    const dist = Math.abs(cardCenter - stageCenter);
    if (dist < closestDist && dist < rect.width * 0.9) {
      closestDist = dist;
      closestIdx = idx;
    }
  });

  spotlightIndex.value = closestIdx;
}

function normalizeLoopScroll(stage) {
  const halfWidth = stage.scrollWidth / 2;
  if (halfWidth <= 0) return;

  if (stage.scrollLeft >= halfWidth) {
    stage.scrollLeft -= halfWidth;
  } else if (stage.scrollLeft < 0) {
    stage.scrollLeft += halfWidth;
  }
}

function step(now) {
  const stage = stageRef.value;
  if (!stage) return;

  if (!lastTime) lastTime = now;
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!props.paused && !isHoveredOrFocused && !isDragging && !prefersReducedMotion) {
    const halfWidth = stage.scrollWidth / 2;
    if (halfWidth > 0) {
      stage.scrollLeft += props.speedPxPerSec * dt;
      normalizeLoopScroll(stage);
    }
  }

  updateSpotlight();
  rafId = window.requestAnimationFrame(step);
}

function onPointerDown(e) {
  if (!props.paused || !stageRef.value) return;
  isDragging = true;
  dragStartX = e.clientX;
  dragStartScrollLeft = stageRef.value.scrollLeft;
  stageRef.value.setPointerCapture?.(e.pointerId);
}

function onPointerMove(e) {
  if (!isDragging || !stageRef.value) return;
  const dx = e.clientX - dragStartX;
  stageRef.value.scrollLeft = dragStartScrollLeft - dx;
  normalizeLoopScroll(stageRef.value);
}

function onPointerUp(e) {
  if (!isDragging) return;
  isDragging = false;
  stageRef.value?.releasePointerCapture?.(e.pointerId);
}

function onWheel(e) {
  if (!props.paused || !stageRef.value) return;
  const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  if (delta !== 0) {
    e.preventDefault();
    stageRef.value.scrollLeft += delta;
    normalizeLoopScroll(stageRef.value);
    updateSpotlight();
  }
}

watch(
  () => props.paused,
  (isPaused) => {
    lastTime = 0;
    if (!isPaused) {
      isDragging = false;
    }
  }
);

onMounted(async () => {
  await nextTick();
  lastTime = performance.now();
  rafId = window.requestAnimationFrame(step);
});

onBeforeUnmount(() => {
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
});
</script>

<template>
  <div class="relative w-full py-3">
    <!-- Subtle edge fade masks -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-linear-to-r from-base-100 to-transparent z-10"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-linear-to-l from-base-100 to-transparent z-10"
    />

    <div
      ref="stageRef"
      class="w-full rounded-2xl select-none"
      :class="
        paused
          ? 'overflow-x-auto cursor-grab active:cursor-grabbing scrollbar-thin'
          : 'overflow-hidden'
      "
      @mouseenter="isHoveredOrFocused = true"
      @mouseleave="isHoveredOrFocused = false"
      @focusin="isHoveredOrFocused = true"
      @focusout="isHoveredOrFocused = false"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @wheel="onWheel"
    >
      <div ref="trackRef" class="flex w-max items-center gap-5 sm:gap-6 px-3 py-2">
        <PartnerLogoCard
          v-for="(client, idx) in clients"
          :key="`a-${client.id}`"
          :ref="(el) => setCardRef(idx, el)"
          :client="client"
          :is-spotlight="spotlightIndex === idx"
        />

        <PartnerLogoCard
          v-for="(client, idx) in clients"
          :key="`b-${client.id}`"
          :ref="(el) => setCardRef(clients.length + idx, el)"
          :client="client"
          :is-spotlight="spotlightIndex === clients.length + idx"
          decorative
        />
      </div>
    </div>
  </div>
</template>