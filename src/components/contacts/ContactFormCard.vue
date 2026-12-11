<script setup>
import { reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { Send, CheckCircle2, AlertCircle } from '@lucide/vue';
import FormField from '../ui/FormField.vue';
import { validateContactForm } from '../../validators/contactValidator.js';

const emit = defineEmits(['submitted']);
const { t } = useI18n();

const form = reactive({
  name: '',
  company: '',
  email: '',
  country: '',
  phone: '',
  message: '',
});

// Stores i18n keys (e.g. 'contact.form.requiredError') or empty string
const fieldErrors = reactive({
  name: '',
  company: '',
  email: '',
  country: '',
  phone: '',
  message: '',
});

const submitting = ref(false);
const submitted = ref(false);
const successKey = ref('');
const errorKey = ref('');

function translateKey(key) {
  return key ? t(key) : '';
}

function resetFieldErrors() {
  Object.keys(fieldErrors).forEach((key) => {
    fieldErrors[key] = '';
  });
}

function resetForm() {
  form.name = '';
  form.company = '';
  form.email = '';
  form.country = '';
  form.phone = '';
  form.message = '';
  errorKey.value = '';
  resetFieldErrors();
}

async function handleSubmit() {
  errorKey.value = '';
  successKey.value = '';
  submitted.value = false;
  resetFieldErrors();

  const result = await validateContactForm(form);
  if (!result.valid) {
    Object.assign(fieldErrors, result.errors);
    return;
  }

  submitting.value = true;

  try {
    // Appel endpoint API
    await new Promise((resolve) => 
      setTimeout(resolve, 600)
    );

    emit('submitted', result.data);
    submitted.value = true;
    successKey.value = 'contact.form.successMessage';
    resetForm();
  } 
  catch {
    errorKey.value = 'contact.form.submitError';
  } 
  finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="rounded-3xl bg-base-100 border border-base-200 shadow-sm p-6 sm:p-8">
    <h3 class="text-xl sm:text-2xl font-bold">
      {{ t('contact.form.heading') }}
    </h3>
    <p class="mt-2 text-sm opacity-75">
      {{ t('contact.form.subheading') }}
    </p>

    <div v-if="submitted" role="status" class="alert alert-success mt-6">
      <CheckCircle2 class="w-5 h-5 shrink-0" />
      <span>{{ translateKey(successKey) }}</span>
    </div>

    <div v-if="errorKey" role="alert" class="alert alert-error mt-6">
      <AlertCircle class="w-5 h-5 shrink-0" />
      <span>{{ translateKey(errorKey) }}</span>
    </div>

    <form class="mt-6 space-y-4" novalidate @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="contact-name"
          v-model="form.name"
          :label="t('contact.form.name')"
          :placeholder="t('contact.form.namePlaceholder')"
          :required="true"
          :disabled="submitting"
          :error="translateKey(fieldErrors.name)"
          @update:model-value="fieldErrors.name = ''"
        />

        <FormField
          id="contact-company"
          v-model="form.company"
          :label="t('contact.form.company')"
          :placeholder="t('contact.form.companyPlaceholder')"
          :disabled="submitting"
          :error="translateKey(fieldErrors.company)"
          @update:model-value="fieldErrors.company = ''"
        />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="contact-email"
          v-model="form.email"
          type="email"
          :label="t('contact.form.email')"
          :placeholder="t('contact.form.emailPlaceholder')"
          :required="true"
          :disabled="submitting"
          :error="translateKey(fieldErrors.email)"
          @update:model-value="fieldErrors.email = ''"
        />

        <FormField
          id="contact-phone"
          v-model="form.phone"
          type="tel"
          :label="t('contact.form.phone')"
          :placeholder="t('contact.form.phonePlaceholder')"
          :disabled="submitting"
          :error="translateKey(fieldErrors.phone)"
          @update:model-value="fieldErrors.phone = ''"
        />
      </div>

      <FormField
        id="contact-country"
        v-model="form.country"
        :label="t('contact.form.country')"
        :placeholder="t('contact.form.countryPlaceholder')"
        :disabled="submitting"
        :error="translateKey(fieldErrors.country)"
        @update:model-value="fieldErrors.country = ''"
      />

      <FormField
        id="contact-message"
        v-model="form.message"
        as="textarea"
        rows="5"
        :label="t('contact.form.message')"
        :placeholder="t('contact.form.messagePlaceholder')"
        :required="true"
        :disabled="submitting"
        :error="translateKey(fieldErrors.message)"
        @update:model-value="fieldErrors.message = ''"
      />

      <div class="pt-2 flex justify-end">
        <button
          type="submit"
          :disabled="submitting"
          class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2"
        >
          <Send class="w-4 h-4" />
          <span>{{ submitting ? t('contact.form.sending') : t('contact.form.submit') }}</span>
        </button>
      </div>
    </form>
  </div>
</template>
