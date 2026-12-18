<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { Mail } from '@lucide/vue';

const { t } = useI18n();

defineProps({
  isDarkTheme: {
    type: Boolean,
    required: true,
  },
});

const services = computed(() => [
  t('footerSection.servicesList.webMobile'),
  t('footerSection.servicesList.branding'),
  t('footerSection.servicesList.marketing'),
  t('footerSection.servicesList.aiAutomation'),
]);

const legalLinks = computed(() => [
  { to: '/mentions-legales', label: t('legal.notices') },
  { to: '/confidentialite', label: t('legal.privacy') },
  { to: '/conditions-generales', label: t('legal.terms') },
]);

const contactInfo = computed(() => ({
  email: 'aria.madacom@gmail.com',
  phones: ['+261 32 03 682 18', '+261 34 07 042 09'],
  address: t('footerSection.addressValue'),
}));
</script>

<template>
  <footer
    class="border-t transition-colors duration-200"
    :class="
      isDarkTheme
        ? 'bg-[#140b08] text-[#f5efe9] border-[#24150f]'
        : 'bg-[#e6d5c8] text-[#24150f] border-[#cbb3a1]'
    "
  >
    <div class="w-full max-w-none px-4 sm:px-6 lg:px-10 py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <!-- Logo en grand + description -->
        <div class="lg:col-span-4 space-y-2.5">
          <div
            class="inline-flex items-center justify-center rounded-2xl px-3.5 py-1.5 transition-colors duration-200"
            :class="isDarkTheme ? 'bg-[#140b08]' : 'bg-[#2a1810]'"
          >
            <img
              src="/aria-logo.webp"
              :alt="t('footerSection.logoAlt')"
              class="h-16 sm:h-20 lg:h-24 w-auto object-contain select-none block"
            />
          </div>
          <p
            class="text-sm sm:text-base max-w-md leading-snug"
            :class="isDarkTheme ? 'text-[#e5d8cf]' : 'text-[#3b2419]'"
          >
            {{ t('footerSection.tagline') }}
          </p>

          <div class="pt-1">
            <RouterLink
              to="/contacts"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f97316] hover:text-[#ea580c] underline underline-offset-4 transition-colors"
            >
              <Mail class="w-4 h-4" />
              <span>{{ t('about.ctaContact') }}</span>
            </RouterLink>
          </div>
        </div>

        <!-- Nos services (en tiret) -->
        <div class="lg:col-span-3 space-y-2">
          <h2 class="text-sm font-bold uppercase tracking-wider text-[#f97316]">
            {{ t('footerSection.servicesTitle') }}
          </h2>
          <ul class="space-y-1 text-sm">
            <li v-for="service in services" :key="service" class="flex items-start gap-2">
              <span class="text-[#f97316] font-bold select-none">-</span>
              <span>{{ service }}</span>
            </li>
          </ul>
        </div>

        <!-- Informations légales -->
        <div class="lg:col-span-2 space-y-2">
          <h2 class="text-sm font-bold uppercase tracking-wider text-[#f97316]">
            {{ t('legal.title') }}
          </h2>
          <ul class="space-y-1 text-sm">
            <li v-for="item in legalLinks" :key="item.to" class="flex items-start gap-2">
              <span class="text-[#f97316] font-bold select-none">-</span>
              <RouterLink
                :to="item.to"
                class="hover:text-[#f97316] underline-offset-4 hover:underline transition-colors"
              >
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Nos contacts -->
        <div class="lg:col-span-3 space-y-2">
          <h2 class="text-sm font-bold uppercase tracking-wider text-[#f97316]">
            {{ t('footerSection.contactsTitle') }}
          </h2>
          <div class="space-y-1 text-sm">
            <p>
              <span class="font-semibold">{{ t('footerSection.emailLabel') }} :</span>
              <a
                :href="`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactInfo.email)}`"
                target="_blank"
                rel="noopener noreferrer"
                class="ml-1.5 underline underline-offset-4 hover:text-[#f97316]"
              >
                {{ contactInfo.email }}
              </a>
            </p>

            <div class="space-y-0.5">
              <p class="font-semibold">{{ t('footerSection.phonesLabel') }} :</p>
              <ul class="space-y-0.5 pl-3">
                <li v-for="phone in contactInfo.phones" :key="phone">
                  <a :href="`tel:${phone.replace(/\s+/g, '')}`" class="hover:text-[#f97316]">
                    {{ phone }}
                  </a>
                </li>
              </ul>
            </div>

            <p>
              <span class="font-semibold">{{ t('footerSection.addressLabel') }} :</span>
              <span class="ml-1.5">{{ contactInfo.address }}</span>
            </p>
          </div>
        </div>
      </div>

      <div
        class="mt-6 pt-4 border-t text-center text-[10px] sm:text-xs"
        :class="isDarkTheme ? 'border-[#24150f] text-[#b9a69b]' : 'border-[#cbb3a1] text-[#4d3124]'"
      >
        <p>© {{ new Date().getFullYear() }} {{ t('footer') }}</p>
      </div>
    </div>
  </footer>
</template>
