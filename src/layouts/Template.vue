<script setup>
import { ref, computed, watch } from 'vue';
import { useStorage, useIntersectionObserver } from '@vueuse/core';
import Navbar from './Navbar.vue';
import Footer from './Footer.vue';
import ChatWidget from '../components/ChatWidget.vue';

const theme = useStorage('aria_theme', 'dark');
const footerRef = ref(null);
const isFooterOverlappingWidget = ref(false);
const isChatOpen = ref(false);

watch(
  theme,
  (val) => {
    document.documentElement.setAttribute('data-theme', val);
  },
  { immediate: true }
);

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark';
}

const isDarkTheme = computed(() => theme.value === 'dark');

useIntersectionObserver(
  footerRef,
  (entries) => {
    const entry = entries[0];
    if (!entry) return;
    isFooterOverlappingWidget.value = entry.isIntersecting;
  },
  {
    rootMargin: '0px 0px -96px 0px',
    threshold: 0,
  }
);

const showChatWidget = computed(
  () => isChatOpen.value || !isFooterOverlappingWidget.value
);
</script>

<template>
  <div
    class="min-h-screen flex flex-col transition-colors duration-200"
    :class="isDarkTheme ? 'bg-[#100906] text-[#f5efe9]' : 'bg-[#f4ece6] text-[#24150f]'"
  >
    <Navbar :is-dark-theme="isDarkTheme" @toggle-theme="toggleTheme" />

    <main class="flex-1">
      <slot :is-dark-theme="isDarkTheme" />
    </main>

    <div ref="footerRef">
      <Footer :is-dark-theme="isDarkTheme" />
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-3 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-3 scale-95 pointer-events-none"
    >
      <ChatWidget
        v-show="showChatWidget"
        v-model:is-open="isChatOpen"
        :is-dark-theme="isDarkTheme"
      />
    </Transition>
  </div>
</template>
