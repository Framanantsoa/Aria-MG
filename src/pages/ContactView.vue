<script setup>
import { useI18n } from 'vue-i18n';
import SectionBlock from '../components/shared/SectionBlock.vue';
import ContactInfoCard from '../components/contacts/ContactInfoCard.vue';
import ContactFormCard from '../components/contacts/ContactFormCard.vue';
import ReadyCard from '../components/shared/ReadyCard.vue';

const { t } = useI18n();

</script>

<template>
  <div>
    <SectionBlock
      id="contact-page"
      :title="t('contact.pageTitle')"
      :description="t('contact.pageDesc')"
      :bordered="false"
    >
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

        <ContactInfoCard class="lg:col-span-5" />

        <ContactFormCard class="lg:col-span-7" />

      </div>
    </SectionBlock>

    <ReadyCard />
  </div>
</template>
