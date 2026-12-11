<script setup>
import { computed, reactive, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ArrowLeft, ArrowRight, Send, CheckCircle2, AlertCircle } from '@lucide/vue';
import SectionBlock from '../components/shared/SectionBlock.vue';
import QuoteStepNeed from '../components/quote/QuoteStepNeed.vue';
import QuoteStepLanguages from '../components/quote/QuoteStepLanguages.vue';
import QuoteStepContact from '../components/quote/QuoteStepContact.vue';
import { validateQuoteStep, validateFullQuote } from '../validators/quoteValidator';

defineProps({
  isDarkTheme: {
    type: Boolean,
    default: true,
  },
});

const route = useRoute();
const { t } = useI18n();

const ALLOWED_SERVICES = ['dev', 'branding', 'marketing', 'ia'];

const currentStep = ref(1);
const totalSteps = 3;

const form = reactive({
  service: '',
  description: '',
  languages: [],
  otherLanguage: '',
  details: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
});

const fieldErrors = reactive({
  service: '',
  description: '',
  languages: '',
  otherLanguage: '',
  details: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
});

const submitting = ref(false);
const submitted = ref(false);
const submitErrorKey = ref('');

function applyOfferQuery(rawOffer) {
  if (typeof rawOffer !== 'string') return;
  const normalized = rawOffer.trim().toLowerCase();
  if (!normalized) return;

  if (ALLOWED_SERVICES.includes(normalized)) {
    form.service = normalized;
    fieldErrors.service = '';
  }
}

watch(
  () => route.query.service,
  (offerValue) => {
    applyOfferQuery(offerValue);
  },
  { immediate: true }
);

const stepsMeta = computed(() => [
  { step: 1, title: t('quote.steps.need') },
  { step: 2, title: t('quote.steps.languages') },
  { step: 3, title: t('quote.steps.contact') },
]);

function clearError(fieldName) {
  if (fieldName in fieldErrors) {
    fieldErrors[fieldName] = '';
  }
}

function clearAllErrors() {
  Object.keys(fieldErrors).forEach((key) => {
    fieldErrors[key] = '';
  });
}

function resetForm() {
  form.service = '';
  form.description = '';
  form.languages = [];
  form.otherLanguage = '';
  form.details = '';
  form.name = '';
  form.company = '';
  form.email = '';
  form.phone = '';
  form.country = '';
  submitErrorKey.value = '';
  currentStep.value = 1;
  clearAllErrors();
  applyOfferQuery(route.query.offer);
}

async function handleNextStep() {
  submitErrorKey.value = '';
  const result = await validateQuoteStep(currentStep.value, form);
  if (!result.valid) {
    Object.assign(fieldErrors, result.errors);
    return;
  }

  clearAllErrors();
  if (currentStep.value < totalSteps) {
    currentStep.value += 1;
  }
}

function handlePrevStep() {
  submitErrorKey.value = '';
  if (currentStep.value > 1) {
    currentStep.value -= 1;
  }
}

async function handleSubmit() {
  submitErrorKey.value = '';
  submitted.value = false;

  const result = await validateFullQuote(form);
  if (!result.valid) {
    Object.assign(fieldErrors, result.errors);
    if (result.errors.service || result.errors.description) {
      currentStep.value = 1;
    } else if (result.errors.languages || result.errors.otherLanguage || result.errors.details) {
      currentStep.value = 2;
    } else {
      currentStep.value = 3;
    }
    return;
  }

  submitting.value = true;
  try {
    // Remplace cet appel par ton endpoint API (ex. POST /api/quotes)
    await new Promise((resolve) => 
        setTimeout(resolve, 600)
    );
    submitted.value = true;
    resetForm();
  } catch {
    submitErrorKey.value = 'quote.form.errors.submitError';
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div>
    <SectionBlock
      id="quote-request"
      :title="t('quote.heading')"
      :description="t('quote.subheading')"
    >
      <div class="pt-2 sm:pt-4">
        <div class="-mx-2 sm:mx-auto max-w-none sm:max-w-3xl lg:max-w-4xl">
          <!-- Stepper indicator -->
          <div class="grid grid-cols-3 gap-2 sm:gap-4 mb-5 sm:mb-6">
            <div
              v-for="item in stepsMeta"
              :key="item.step"
              class="rounded-2xl border px-2.5 py-2.5 sm:px-4 sm:py-3 transition-colors"
              :class="
                currentStep === item.step
                  ? 'border-[#f97316] bg-[#f97316]/10'
                  : currentStep > item.step
                    ? 'border-[#f97316]/40 bg-base-100 opacity-90'
                    : 'border-base-200 bg-base-100 opacity-65'
              "
            >
              <div class="text-xs font-semibold text-[#f97316]">
                {{ t('quote.stepLabel', { step: item.step, total: totalSteps }) }}
              </div>
              <div class="text-xs sm:text-sm font-bold truncate mt-0.5">
                {{ item.title }}
              </div>
            </div>
          </div>

          <div class="rounded-3xl bg-base-100 border border-base-200 shadow-sm p-4 sm:p-8">
            <div v-if="submitted" role="status" class="alert alert-success mb-6">
              <CheckCircle2 class="w-5 h-5 shrink-0" />
              <span>{{ t('quote.form.successMessage') }}</span>
            </div>

            <div v-if="submitErrorKey" role="alert" class="alert alert-error mb-6">
              <AlertCircle class="w-5 h-5 shrink-0" />
              <span>{{ t(submitErrorKey) }}</span>
            </div>

            <form novalidate @submit.prevent="handleSubmit">
              <QuoteStepNeed
                v-if="currentStep === 1"
                v-model:service="form.service"
                v-model:description="form.description"
                :errors="fieldErrors"
                :disabled="submitting"
                @clear-error="clearError"
              />

              <QuoteStepLanguages
                v-else-if="currentStep === 2"
                v-model:languages="form.languages"
                v-model:otherLanguage="form.otherLanguage"
                v-model:details="form.details"
                :errors="fieldErrors"
                :disabled="submitting"
                @clear-error="clearError"
              />

              <QuoteStepContact
                v-else
                v-model:name="form.name"
                v-model:company="form.company"
                v-model:email="form.email"
                v-model:phone="form.phone"
                v-model:country="form.country"
                :errors="fieldErrors"
                :disabled="submitting"
                @clear-error="clearError"
              />

              <div class="mt-8 pt-4 border-t border-base-200 flex items-center justify-between gap-3">
                <button
                  v-if="currentStep > 1"
                  type="button"
                  :disabled="submitting"
                  class="btn btn-ghost gap-2"
                  @click="handlePrevStep"
                >
                  <ArrowLeft class="w-4 h-4" />
                  <span>{{ t('quote.actions.previous') }}</span>
                </button>
                <span v-else />

                <button
                  v-if="currentStep < totalSteps"
                  type="button"
                  :disabled="submitting"
                  class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2"
                  @click="handleNextStep"
                >
                  <span>{{ t('quote.actions.next') }}</span>
                  <ArrowRight class="w-4 h-4" />
                </button>

                <button
                  v-else
                  type="submit"
                  :disabled="submitting"
                  class="btn bg-[#f97316] hover:bg-[#ea580c] text-white border-0 gap-2"
                >
                  <Send class="w-4 h-4" />
                  <span>{{ submitting ? t('quote.actions.submitting') : t('quote.actions.submit') }}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </SectionBlock>
  </div>
</template>
