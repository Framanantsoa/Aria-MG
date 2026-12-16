<script setup>
import { useI18n } from 'vue-i18n';
import FormField from '../ui/FormField.vue';

const name = defineModel('name', { type: String, default: '' });
const company = defineModel('company', { type: String, default: '' });
const email = defineModel('email', { type: String, default: '' });
const phone = defineModel('phone', { type: String, default: '' });
const country = defineModel('country', { type: String, default: '' });

defineProps({
  errors: { type: Object, default: () => ({}), },
  disabled: { type: Boolean, default: false, },
});

const emit = defineEmits(['clear-error']);

const { t } = useI18n();

function translateKey(key) {
  return key ? t(key) : '';
}
</script>

<template>
  <div class="space-y-4">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormField
        id="quote-name"
        v-model="name"
        :label="t('quote.form.name')"
        :placeholder="t('quote.form.namePlaceholder')"
        :required="true"
        :disabled="disabled"
        :error="translateKey(errors.name)"
        @update:model-value="emit('clear-error', 'name')"
      />

      <FormField
        id="quote-company"
        v-model="company"
        :label="t('quote.form.company')"
        :placeholder="t('quote.form.companyPlaceholder')"
        :required="true"
        :disabled="disabled"
        :error="translateKey(errors.company)"
        @update:model-value="emit('clear-error', 'company')"
      />
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormField
        id="quote-email"
        v-model="email"
        type="email"
        :label="t('quote.form.email')"
        :placeholder="t('quote.form.emailPlaceholder')"
        :required="true"
        :disabled="disabled"
        :error="translateKey(errors.email)"
        @update:model-value="emit('clear-error', 'email')"
      />

      <FormField
        id="quote-phone"
        v-model="phone"
        type="tel"
        :label="t('quote.form.phone')"
        :placeholder="t('quote.form.phonePlaceholder')"
        :required="true"
        :disabled="disabled"
        :error="translateKey(errors.phone)"
        @update:model-value="emit('clear-error', 'phone')"
      />
    </div>

    <FormField
      id="quote-country"
      v-model="country"
      :label="t('quote.form.country')"
      :placeholder="t('quote.form.countryPlaceholder')"
      :disabled="disabled"
      :error="translateKey(errors.country)"
      @update:model-value="emit('clear-error', 'country')"
    />
  </div>
</template>
