<script setup>
import { computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import FormCheckbox from '../ui/FormCheckbox.vue';
import FormField from '../ui/FormField.vue';

const languages = defineModel('languages', {
  type: Array,
  default: () => [],
});
const otherLanguage = defineModel('otherLanguage', {
  type: String,
  default: '',
});
const details = defineModel('details', {
  type: String,
  default: '',
});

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

const languageOptions = computed(() => [
  { value: 'FR', label: t('quote.form.languages.fr') },
  { value: 'EN', label: t('quote.form.languages.en') },
  { value: 'MG', label: t('quote.form.languages.mg') },
  { value: 'ES', label: t('quote.form.languages.es') },
  { value: 'other', label: t('quote.form.languages.other') },
]);

const hasOtherSelected = computed(() => languages.value.includes('other'));

watch(hasOtherSelected, (selected) => {
  if (!selected) {
    otherLanguage.value = '';
    emit('clear-error', 'otherLanguage');
  }
});

function translateKey(key) {
  return key ? t(key) : '';
}
</script>

<template>
  <div class="space-y-5">
    <fieldset class="w-full">
      <legend class="label pb-2">
        <span class="label-text font-medium">
          {{ t('quote.form.languagesLabel') }}
          <span class="text-error ml-0.5" aria-hidden="true">*</span>
        </span>
      </legend>

      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
        <FormCheckbox
          v-for="lang in languageOptions"
          :key="lang.value"
          :id="`quote-lang-${lang.value.toLowerCase()}`"
          v-model="languages"
          :value="lang.value"
          :label="lang.label"
          :disabled="disabled"
          @update:model-value="emit('clear-error', 'languages')"
        />
      </div>

      <p
        v-if="errors.languages"
        role="alert"
        class="text-xs text-error mt-1.5 leading-snug"
      >
        {{ translateKey(errors.languages) }}
      </p>
    </fieldset>

    <FormField
      v-if="hasOtherSelected"
      id="quote-other-language"
      v-model="otherLanguage"
      :label="t('quote.form.otherLanguage')"
      :placeholder="t('quote.form.otherLanguagePlaceholder')"
      :required="true"
      :disabled="disabled"
      :error="translateKey(errors.otherLanguage)"
      @update:model-value="emit('clear-error', 'otherLanguage')"
    />

    <FormField
      id="quote-details"
      v-model="details"
      as="textarea"
      rows="4"
      :label="t('quote.form.details')"
      :placeholder="t('quote.form.detailsPlaceholder')"
      :disabled="disabled"
      :error="translateKey(errors.details)"
      @update:model-value="emit('clear-error', 'details')"
    />
  </div>
</template>
    