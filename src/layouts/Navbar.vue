<script setup>
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { Menu, Sun, Moon, Rocket } from '@lucide/vue';

defineProps({
  isDarkTheme: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(['toggle-theme']);

const { t, locale } = useI18n();

const navItems = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.solution', to: '/solutions' },
  { key: 'nav.realisations', to: '/realisations' },
  { key: 'nav.about', to: '/a-propos' },
  { key: 'nav.faq', to: '/faq' },
];

function setLocale(nextLocale) {
  locale.value = nextLocale;
  localStorage.setItem('aria_locale', nextLocale);
  document.documentElement.setAttribute('lang', nextLocale);
}

function closeMobileMenu(event) {
  event.currentTarget?.blur();
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
}
</script>

<template>
  <header
    class="sticky top-0 z-40 w-full backdrop-blur border-b transition-colors duration-200"
    :class="
      isDarkTheme
        ? 'bg-[#100906]/95 border-[#24150f] text-[#f5efe9]'
        : 'bg-[#e6d5c8]/95 border-[#cbb3a1] text-[#24150f]'
    "
  >
    <div class="navbar w-full max-w-none h-24 min-h-24 px-4 sm:px-6 lg:px-10 gap-2">
      <!-- Logo à gauche -->
      <div class="navbar-start lg:flex-1 lg:basis-0 min-w-0">
        <RouterLink
          to="/"
          :aria-label="t('nav.homeAria')"
          class="inline-flex items-center justify-center rounded-2xl px-2.5 py-1.5 transition-colors duration-200 border-0 outline-none ring-0 shadow-none focus:outline-none focus-visible:outline-none select-none shrink-0"
          :class="isDarkTheme ? 'bg-[#100906]' : 'bg-[#2a1810]'"
        >
          <img
            src="/aria-logo.webp"
            alt="ARIA"
            class="h-12 sm:h-14 lg:h-18 w-auto max-w-none object-contain border-0 outline-none shadow-none bg-transparent block"
          />
        </RouterLink>
      </div>

      <!-- Liens desktop au centre -->
      <nav
        aria-label="Primary navigation"
        class="navbar-center hidden lg:flex lg:shrink-0 items-center justify-center gap-3"
      >
        <ul class="menu menu-horizontal px-1 gap-2 text-base items-center flex-nowrap">
          <li v-for="item in navItems" :key="item.to" class="shrink-0">
            <RouterLink
              :to="item.to"
              class="rounded-full px-4 py-2 whitespace-nowrap transition-colors hover:bg-[#f97316]/20"
              active-class="!bg-[#f97316] !text-white font-semibold rounded-full"
            >
              {{ t(item.key) }}
            </RouterLink>
          </li>
        </ul>

        <RouterLink
          to="/devis"
          class="btn btn-lg bg-[#633317] text-sm ml-6 hover:bg-[#7a3c18] text-white border-0 rounded-full px-4 gap-2 font-semibold whitespace-nowrap shrink-0 shadow-none"
          active-class="ring-1 ring-white/80"
        >
          <Rocket class="w-4 h-4 shrink-0" />
          <span>{{ t('about.ctaQuote') }}</span>
        </RouterLink>
      </nav>

      <!-- Bouton mobile (icône seule) + Thème + Drapeaux + Menu sandwich à droite -->
      <div class="navbar-end lg:flex-1 lg:basis-0 shrink-0 justify-end gap-1.5 sm:gap-3">
        <RouterLink
          to="/devis"
          :aria-label="t('about.ctaQuote')"
          :title="t('about.ctaQuote')"
          class="btn btn-circle btn-md sm:btn-lg lg:hidden bg-[#633317] hover:bg-[#7a3c18] text-white border-0 shrink-0 shadow-none"
          active-class="ring-2 ring-white/80"
        >
          <Rocket class="w-4 h-4 sm:w-5 sm:h-5" />
        </RouterLink>

        <button
          type="button"
          class="btn btn-ghost btn-circle btn-sm sm:btn-md border-0 shadow-none shrink-0"
          :class="isDarkTheme ? 'text-[#f5efe9] hover:bg-[#1e120c]' : 'text-[#24150f] hover:bg-[#d7c2b2]'"
          :aria-label="isDarkTheme ? t('theme.switchToLight') : t('theme.switchToDark')"
          @click="emit('toggle-theme')"
        >
          <Sun v-if="isDarkTheme" class="w-4 h-4 sm:w-5 sm:h-5" />
          <Moon v-else class="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <div
          role="group"
          aria-label="Language switcher"
          class="join shrink-0 rounded-lg overflow-hidden border"
          :class="isDarkTheme ? 'border-[#2b1912] bg-[#160d09]' : 'border-[#cbb3a1] bg-[#ede0d6]'"
        >
          <button
            type="button"
            aria-label="Français"
            title="Français"
            class="btn join-item h-7 min-h-7 sm:h-8 sm:min-h-8 px-2 sm:px-2.5 min-w-0 border-0 shadow-none text-sm sm:text-base leading-none"
            :class="
              locale === 'fr'
                ? 'bg-[#f97316] text-white hover:bg-[#ea580c]'
                : isDarkTheme
                  ? 'btn-ghost text-[#f5efe9] hover:bg-[#1e120c]'
                  : 'btn-ghost text-[#24150f] hover:bg-[#d7c2b2]'
            "
            @click="setLocale('fr')"
          >
            <span aria-hidden="true" class="inline-block leading-none">🇫🇷</span>
          </button>
          <button
            type="button"
            aria-label="English"
            title="English"
            class="btn join-item h-7 min-h-7 sm:h-8 sm:min-h-8 px-2 sm:px-2.5 min-w-0 border-0 shadow-none text-sm sm:text-base leading-none"
            :class="
              locale === 'en'
                ? 'bg-[#f97316] text-white hover:bg-[#ea580c]'
                : isDarkTheme
                  ? 'btn-ghost text-[#f5efe9] hover:bg-[#1e120c]'
                  : 'btn-ghost text-[#24150f] hover:bg-[#d7c2b2]'
            "
            @click="setLocale('en')"
          >
            <span aria-hidden="true" class="inline-block leading-none">🇬🇧</span>
          </button>
        </div>

        <!-- Menu burger mobile à droite -->
        <div class="dropdown dropdown-end lg:hidden shrink-0">
          <div
            tabindex="0"
            role="button"
            class="btn btn-ghost btn-square btn-sm sm:btn-md border-0 shadow-none"
            :class="isDarkTheme ? 'text-[#f5efe9] hover:bg-[#1e120c]' : 'text-[#24150f] hover:bg-[#d7c2b2]'"
            :aria-label="t('nav.menu')"
          >
            <Menu class="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <ul
            tabindex="0"
            class="menu menu-sm dropdown-content rounded-box z-50 mt-3 w-56 p-2 shadow-lg border gap-1"
            :class="
              isDarkTheme
                ? 'bg-[#160d09] text-[#f5efe9] border-[#24150f]'
                : 'bg-[#ede0d6] text-[#24150f] border-[#cbb3a1]'
            "
          >
            <li v-for="item in navItems" :key="item.to">
              <RouterLink
                :to="item.to"
                class="rounded-2xl px-4 py-2 transition-colors hover:bg-[#f97316]/20"
                active-class="!bg-[#f97316] !text-white font-semibold rounded-2xl"
                @click="closeMobileMenu"
              >
                {{ t(item.key) }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </header>
</template>
