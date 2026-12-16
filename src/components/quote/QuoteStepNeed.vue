<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import FormSelect from '../ui/FormSelect.vue';
import FormField from '../ui/FormField.vue';

const service = defineModel('service', { type: String, default: '' });
const description = defineModel('description', { type: String, default: '' });

defineProps({
  errors: {
    type: Object,
    default: () => ({}),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['clear-error']);

const { t } = useI18n();

const serviceOptions = computed(() => [
  { value: 'dev', label: t('quote.form.services.dev') },
  { value: 'branding', label: t('quote.form.services.branding') },
  { value: 'marketing', label: t('quote.form.services.marketing') },
  { value: 'ia', label: t('quote.form.services.ia') },
]);

function translateKey(key) {
  return key ? t(key) : '';
}
</script>

<template>
  <div class="space-y-5">
    <FormSelect
      id="quote-service"
      v-model="service"
      :label="t('quote.form.service')"
      :placeholder="t('quote.form.servicePlaceholder')"
      :options="serviceOptions"
      :required="true"
      :disabled="disabled"
      :error="translateKey(errors.service)"
      @update:model-value="emit('clear-error', 'service')"
    />

    <FormField
      id="quote-description"
      v-model="description"
      as="textarea"
      rows="5"
      :label="t('quote.form.description')"
      :placeholder="t('quote.form.descriptionPlaceholder')"
      :required="true"
      :disabled="disabled"
      :error="translateKey(errors.description)"
      @update:model-value="emit('clear-error', 'description')"
    />
  </div>
</template>