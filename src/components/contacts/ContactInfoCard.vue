<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Mail, Phone, MapPin, Clock, MessageCircle } from '@lucide/vue';

const props = defineProps({
  email: {
    type: String,
    default: 'aria.madacom@gmail.com',
  },
  phones: {
    type: Array,
    default: () => ['+261 32 03 682 18', '+261 34 07 042 09'],
  },
  whatsappNumber: {
    type: String,
    default: '261320368218',
  },
});

const { t } = useI18n();

const whatsappUrl = computed(() => {
  const text = encodeURIComponent(t('contact.whatsappPrefill'));
  return `https://wa.me/${props.whatsappNumber}?text=${text}`;
});

const gmailComposeUrl = computed(
  () => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(props.email)}`,
);
</script>

<template>
  <aside
    class="rounded-3xl bg-base-200/70 border border-base-300/70 p-6 sm:p-8 space-y-6"
  >
    <div>
      <h3 class="text-xl sm:text-2xl font-bold">
        {{ t('contact.info.heading') }}
      </h3>
      <p class="mt-2 text-sm opacity-75 leading-relaxed">
        {{ t('contact.info.subheading') }}
      </p>
    </div>

    <div class="space-y-5 text-sm sm:text-base">
      <!-- Email -->
      <div class="flex items-start gap-3.5">
        <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0 mt-0.5">
          <Mail class="w-4 h-4" />
        </span>
        <div>
          <p class="text-xs font-bold uppercase tracking-wider opacity-65">
            {{ t('contact.info.emailLabel') }}
          </p>
          <a
            :href="gmailComposeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="font-medium underline underline-offset-4 hover:text-[#f97316] transition-colors break-all"
          >
            {{ email }}
          </a>
        </div>
      </div>

      <!-- Téléphones -->
      <div class="flex items-start gap-3.5">
        <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0 mt-0.5">
          <Phone class="w-4 h-4" />
        </span>
        <div>
          <p class="text-xs font-bold uppercase tracking-wider opacity-65">
            {{ t('contact.info.phoneLabel') }}
          </p>
          <ul class="mt-0.5 space-y-1">
            <li v-for="phone in phones" :key="phone">
              <a
                :href="`tel:${phone.replace(/\s+/g, '')}`"
                class="font-medium hover:text-[#f97316] transition-colors"
              >
                {{ phone }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Adresse -->
      <div class="flex items-start gap-3.5">
        <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0 mt-0.5">
          <MapPin class="w-4 h-4" />
        </span>
        <div>
          <p class="text-xs font-bold uppercase tracking-wider opacity-65">
            {{ t('contact.info.addressLabel') }}
          </p>
          <p class="font-medium mt-0.5">
            {{ t('contact.info.addressValue') }}
          </p>
        </div>
      </div>

      <!-- Horaires -->
      <div class="flex items-start gap-3.5">
        <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0 mt-0.5">
          <Clock class="w-4 h-4" />
        </span>
        <div>
          <p class="text-xs font-bold uppercase tracking-wider opacity-65">
            {{ t('contact.info.hoursLabel') }}
          </p>
          <p class="font-medium mt-0.5">
            {{ t('contact.info.hoursValue') }}
          </p>
        </div>
      </div>
    </div>

    <!-- Bouton WhatsApp -->
    <div class="pt-2 border-t border-base-300/70">
      <a
        :href="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white border-0 gap-2.5"
      >
        <MessageCircle class="w-4 h-4" />
        <span>{{ t('contact.whatsappButton') }}</span>
      </a>
    </div>
  </aside>
</template>
