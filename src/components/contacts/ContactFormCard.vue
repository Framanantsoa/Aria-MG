<script setup>
import { reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { Send, CheckCircle2, AlertCircle } from '@lucide/vue';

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

const submitting = ref(false);
const submitted = ref(false);
const errorMessage = ref('');

function resetForm() {
  form.name = '';
  form.company = '';
  form.email = '';
  form.country = '';
  form.phone = '';
  form.message = '';
}

async function handleSubmit() {
  errorMessage.value = '';
  submitted.value = false;

  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    errorMessage.value = t('contact.form.requiredError');
    return;
  }

  submitting.value = true;

  try {
    const payload = {
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      country: form.country.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };

    // Remplace cet appel par ton endpoint API si nécessaire (ex. POST /api/contact)
    await new Promise((resolve) => setTimeout(resolve, 600));

    emit('submitted', payload);
    submitted.value = true;
    resetForm();
  } catch {
    errorMessage.value = t('contact.form.submitError');
  } finally {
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
      <span>{{ t('contact.form.successMessage') }}</span>
    </div>

    <div v-if="errorMessage" role="alert" class="alert alert-error mt-6">
      <AlertCircle class="w-5 h-5 shrink-0" />
      <span>{{ errorMessage }}</span>
    </div>

    <form class="mt-6 space-y-5" @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <!-- Nom -->
        <div class="form-control">
          <label for="contact-name" class="label">
            <span class="label-text font-medium">{{ t('contact.form.name') }} *</span>
          </label>
          <input
            id="contact-name"
            v-model="form.name"
            type="text"
            required
            :placeholder="t('contact.form.namePlaceholder')"
            class="input input-bordered w-full focus:border-[#f97316] focus:outline-none"
          />
        </div>

        <!-- Entreprise -->
        <div class="form-control">
          <label for="contact-company" class="label">
            <span class="label-text font-medium">{{ t('contact.form.company') }}</span>
          </label>
          <input
            id="contact-company"
            v-model="form.company"
            type="text"
            :placeholder="t('contact.form.companyPlaceholder')"
            class="input input-bordered w-full focus:border-[#f97316] focus:outline-none"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <!-- Email -->
        <div class="form-control">
          <label for="contact-email" class="label">
            <span class="label-text font-medium">{{ t('contact.form.email') }} *</span>
          </label>
          <input
            id="contact-email"
            v-model="form.email"
            type="email"
            required
            :placeholder="t('contact.form.emailPlaceholder')"
            class="input input-bordered w-full focus:border-[#f97316] focus:outline-none"
          />
        </div>

        <!-- Téléphone -->
        <div class="form-control">
          <label for="contact-phone" class="label">
            <span class="label-text font-medium">{{ t('contact.form.phone') }}</span>
          </label>
          <input
            id="contact-phone"
            v-model="form.phone"
            type="tel"
            :placeholder="t('contact.form.phonePlaceholder')"
            class="input input-bordered w-full focus:border-[#f97316] focus:outline-none"
          />
        </div>
      </div>

      <!-- Pays -->
      <div class="form-control">
        <label for="contact-country" class="label">
          <span class="label-text font-medium">{{ t('contact.form.country') }}</span>
        </label>
        <input
          id="contact-country"
          v-model="form.country"
          type="text"
          :placeholder="t('contact.form.countryPlaceholder')"
          class="input input-bordered w-full focus:border-[#f97316] focus:outline-none"
        />
      </div>

      <!-- Message -->
      <div class="form-control">
        <label for="contact-message" class="label">
          <span class="label-text font-medium">{{ t('contact.form.message') }} *</span>
        </label>
        <textarea
          id="contact-message"
          v-model="form.message"
          rows="5"
          required
          :placeholder="t('contact.form.messagePlaceholder')"
          class="textarea textarea-bordered w-full focus:border-[#f97316] focus:outline-none leading-relaxed"
        />
      </div>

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
