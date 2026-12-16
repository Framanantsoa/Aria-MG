<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { MessageSquare, X, Send, UserCircle } from '@lucide/vue';

const CHAT_API_URL = 'https://www.aria-mg.com/api/chat';

const props = defineProps({
  isDarkTheme: {
    type: Boolean,
    required: true,
  },
});

const isOpen = defineModel('isOpen', {
  type: Boolean,
  default: false,
});

const { t, locale } = useI18n();

const isHovered = ref(false);
const isSending = ref(false);
const tickBeat = ref(false);
const draftMessage = ref('');
const messagesContainerRef = ref(null);
const messages = ref([
  {
    id: 1,
    from: 'bot',
    text: t('chat.greeting'),
  },
]);

async function scrollToBottom() {
  await nextTick();
  const container = messagesContainerRef.value;
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
}

watch(locale, () => {
  if (messages.value.length === 1 && messages.value[0].from === 'bot') {
    messages.value[0].text = t('chat.greeting');
  }
});

watch(isOpen, (open) => {
  if (open) {
    scrollToBottom();
  }
});

let motionTimer = null;

function handleKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) {
    isOpen.value = false;
  }
}

onMounted(() => {
  motionTimer = window.setInterval(() => {
    if (!isOpen.value && !isHovered.value) {
      tickBeat.value = !tickBeat.value;
    }
  }, 1000);
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  if (motionTimer) {
    window.clearInterval(motionTimer);
  }
  window.removeEventListener('keydown', handleKeydown);
});

function toggleChat() {
  isOpen.value = !isOpen.value;
  tickBeat.value = false;
}

function buildPayload(currentMessages) {
  return {
    messages: currentMessages
      .filter((m) => !m.isError)
      .map((m) => ({
        role: m.from === 'bot' ? 'assistant' : 'user',
        content: m.text,
      })),
    locale: locale.value,
  };
}

async function sendMessage() {
  const content = draftMessage.value.trim();
  if (!content || isSending.value) return;

  const userMsg = {
    id: Date.now(),
    from: 'user',
    text: content,
  };

  messages.value.push(userMsg);
  draftMessage.value = '';
  isSending.value = true;
  await scrollToBottom();

  try {
    const payload = buildPayload(messages.value);
    const response = await fetch(CHAT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const replyText =
      typeof data?.reply === 'string' && data.reply.trim()
        ? data.reply.trim()
        : t('chat.errorReply');

    messages.value.push({
      id: Date.now() + 1,
      from: 'bot',
      text: replyText,
    });
  } catch {
    messages.value.push({
      id: Date.now() + 1,
      from: 'bot',
      text: t('chat.errorReply'),
      isError: true,
    });
  } finally {
    isSending.value = false;
    await scrollToBottom();
  }
}
</script>

<template>
  <div>
    <!-- Voile d'isolation de la page lorsque la discussion est ouverte -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        aria-hidden="true"
        class="fixed inset-0 z-40 backdrop-blur-[2px] transition-colors duration-200"
        :class="
          props.isDarkTheme
            ? 'bg-[#090503]/70'
            : 'bg-[#24150f]/35'
        "
        @click="isOpen = false"
      />
    </Transition>

    <div class="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      <!-- Fenêtre de discussion ouverte : centrée et ajustée sur mobile, ancrée à droite sur >= sm -->
      <div
        v-if="isOpen"
        role="dialog"
        aria-modal="true"
        :aria-label="t('chat.title')"
        class="fixed bottom-20 left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-md sm:static sm:left-auto sm:translate-x-0 sm:w-104 rounded-2xl border shadow-2xl overflow-hidden transition-colors duration-200"
        :class="
          props.isDarkTheme
            ? 'bg-[#160d09] text-[#f5efe9] border-[#2b1912]'
            : 'bg-[#ede0d6] text-[#24150f] border-[#cbb3a1]'
        "
      >
        <div class="flex items-center justify-between px-4 py-3 bg-[#f97316] text-white">
          <div class="flex items-center gap-2">
            <UserCircle class="w-5 h-5 shrink-0" /> &bull;
            <span class="font-semibold text-sm">{{ t('chat.title') }}</span>
          </div>
          <button
            type="button"
            class="btn btn-ghost btn-xs btn-circle text-white hover:bg-black/15 border-0"
            :aria-label="t('chat.close')"
            @click="isOpen = false"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div
          ref="messagesContainerRef"
          class="p-4 space-y-3 max-h-[55dvh] sm:max-h-120 overflow-y-auto text-sm"
        >
          <div
            v-for="msg in messages"
            :key="msg.id"
            class="rounded-xl px-3 py-2 max-w-[85%] leading-relaxed whitespace-pre-line"
            :class="
              msg.from === 'user'
                ? 'ml-auto bg-[#f97316] text-white'
                : msg.isError
                  ? 'bg-error/15 text-error border border-error/30'
                  : props.isDarkTheme
                    ? 'bg-[#22140e] text-[#f5efe9]'
                    : 'bg-[#e6d5c8] text-[#24150f]'
            "
          >
            {{ msg.text }}
          </div>

          <div
            v-if="isSending"
            class="rounded-xl px-3 py-2 max-w-[85%] leading-relaxed flex items-center gap-1.5"
            :class="
              props.isDarkTheme
                ? 'bg-[#22140e] text-[#f5efe9]/75'
                : 'bg-[#e6d5c8] text-[#24150f]/75'
            "
          >
            <span class="loading loading-dots loading-xs text-[#f97316]" />
            <span class="text-xs">{{ t('chat.typing') }}</span>
          </div>
        </div>

        <form
          class="flex items-center gap-2 p-2.5 border-t"
          :class="props.isDarkTheme ? 'border-[#2b1912] bg-[#100906]' : 'border-[#cbb3a1] bg-[#f4ece6]'"
          @submit.prevent="sendMessage"
        >
          <input
            v-model="draftMessage"
            type="text"
            :disabled="isSending"
            :placeholder="t('chat.placeholder')"
            class="input input-sm flex-1 min-w-0 border-0 focus:outline-none bg-transparent"
            :class="
              props.isDarkTheme
                ? 'text-[#f5efe9] placeholder:text-[#f5efe9]/45'
                : 'text-[#24150f] placeholder:text-[#24150f]/50'
            "
          />
          <button
            type="submit"
            :disabled="isSending || !draftMessage.trim()"
            class="btn btn-sm btn-circle shrink-0 bg-[#f97316] hover:bg-[#ea580c] text-white border-0 disabled:opacity-50"
            :aria-label="t('chat.send')"
          >
            <Send class="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      <!-- Bouton flottant avec mouvement cadencé toutes les 1s -->
      <button
        type="button"
        class="group relative inline-flex items-center justify-center rounded-full p-2.5 sm:gap-2.5 sm:px-4 sm:py-3 bg-[#f97316] hover:bg-[#ea580c] text-white shadow-lg transition-all duration-300 cursor-pointer border-0"
        :class="[
          tickBeat && !isOpen && !isHovered ? '-translate-y-1.5 scale-105' : 'translate-y-0 scale-100',
          props.isDarkTheme
            ? 'ring-2 ring-[#f5efe9]/15 shadow-black/50'
            : 'ring-2 ring-[#24150f]/15 shadow-[#24150f]/20',
        ]"
        :aria-label="props.isDarkTheme ? t('chat.openDark') : t('chat.openLight')"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
        @click="toggleChat"
      >
        <span
          class="flex items-center justify-center w-8 h-8 rounded-full transition-colors"
          :class="props.isDarkTheme ? 'bg-[#100906]/30 text-[#f5efe9]' : 'bg-white/20 text-white'"
        >
          <MessageSquare class="w-4 h-4" />
        </span>

        <span
          class="hidden sm:inline text-sm font-semibold tracking-wide sm:pr-1 transition-colors"
          :class="props.isDarkTheme ? 'text-[#fffaf5]' : 'text-white'"
        >
          {{ props.isDarkTheme ? t('chat.buttonDark') : t('chat.buttonLight') }}
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .transition-all,
  .transition-opacity {
    transition: none !important;
    transform: none !important;
  }
}
</style>
