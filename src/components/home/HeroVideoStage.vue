<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { Play, Pause } from '@lucide/vue';

defineProps({
    src: {
        type: String,
        default: '/hero-back.mp4',
    },
});

const { t } = useI18n();

const videoRef = ref(null);
const isPaused = ref(false);

function toggleVideo() {
    const video = videoRef.value;
    if (!video) return;

    if (video.paused) {
        video.play();
        isPaused.value = false;
    } else {
        video.pause();
        isPaused.value = true;
    }
}
</script>

<template>
    <div class="lg:col-span-8 xl:col-span-9 w-full h-full flex items-center justify-center min-h-0">
        <div role="button" tabindex="0"
         :aria-label="isPaused ? t('video.play', 'Play video') : t('video.pause', 'Pause video')"
         class="group relative aspect-video w-full max-w-full max-h-full rounded-2xl overflow-hidden bg-neutral shadow-sm cursor-pointer select-none"
         @click="toggleVideo"
         @keydown.space.prevent="toggleVideo"
         @keydown.enter.prevent="toggleVideo"
        >
            <video ref="videoRef" :src="src" autoplay muted loop playsinline
             preload="metadata"
             class="w-full h-full object-cover block"
             @play="isPaused = false"
             @pause="isPaused = true"
            />

        <div class="absolute inset-0 bg-neutral/20 pointer-events-none" aria-hidden="true" />
            <!-- Center status badge: always visible when paused, shown on hover when playing -->
            <div
                class="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-200"
                :class="isPaused ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'"
            >
                <span
                class="w-14 h-14 rounded-full bg-[#100906]/75 text-white backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-lg"
                >
                <Play v-if="isPaused" class="w-6 h-6 ml-0.5" />
                <Pause v-else class="w-6 h-6" />
                </span>
            </div>
        </div>
    </div>
</template>
