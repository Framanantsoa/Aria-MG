<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Mail, Phone, MapPin, Clock, MessageCircle } from '@lucide/vue';
import ContactInfoItem from './ContactInfoItem.vue';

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
    class="rounded-3xl bg-base-200/70 border border-base-300/70 p-6 sm:p-8 flex flex-col gap-6"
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
      <ContactInfoItem
        :icon="Mail"
        :label="t('contact.info.emailLabel')"
      >
        <a
          :href="gmailComposeUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium underline underline-offset-4 hover:text-[#f97316] transition-colors break-all inline-block mt-0.5"
        >
          {{ email }}
        </a>
      </ContactInfoItem>

      <ContactInfoItem
        :icon="Phone"
        :label="t('contact.info.phoneLabel')"
      >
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
      </ContactInfoItem>

      <ContactInfoItem
        :icon="MapPin"
        :label="t('contact.info.addressLabel')"
        :value="t('contact.info.addressValue')"
      />

      <ContactInfoItem
        :icon="Clock"
        :label="t('contact.info.hoursLabel')"
        :value="t('contact.info.hoursValue')"
      />
    </div>

    <div class="mt-auto pt-4 border-t border-base-300/70">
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
