import { ref } from 'vue';
import { getApiBaseUrl } from '../utils/env';

const API_BASE_URL = getApiBaseUrl();
const QUOTE_API_URL = `${API_BASE_URL}/quotes`;

function formatLanguages(languages = [], otherLanguage = '') {
   if (!Array.isArray(languages)) return '';

   const customLang = String(otherLanguage || '').trim();

   return languages
      .map((lang) => {
         if (lang === 'other') {
         return customLang;
         }
         return String(lang || '').trim();
      })
      .filter(Boolean)
      .join(', ');
}

function buildQuotePayload(values) {
   const detailsText = String(values.details || '').trim();
   const companyText = String(values.company || '').trim();
   const phoneText = String(values.phone || '').trim();
   const countryText = String(values.country || '').trim();

   return {
      service: String(values.service || '').trim(),
      name: String(values.name || '').trim(),
      email: String(values.email || '').trim(),
      projectDescription: String(values.description || '').trim(),
      languages: formatLanguages(values.languages, values.otherLanguage),
      company: companyText || null,
      country: countryText || null,
      phone: phoneText || null,
      message: detailsText || null,
   };
}

export function useQuoteRequest() {
   const submitting = ref(false);
   const submitted = ref(false);
   const successKey = ref('');
   const errorKey = ref('');

   function resetStatus() {
      submitted.value = false;
      successKey.value = '';
      errorKey.value = '';
   }

   async function sendQuoteRequest(values) {
      resetStatus();
      submitting.value = true;

      try {
         const payload = buildQuotePayload(values);

         const response = await fetch(QUOTE_API_URL, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               Accept: 'application/json',
            },
            body: JSON.stringify(payload),
         });

         const data = await response.json().catch(() => null);

         if (!response.ok || (data && data.ok === false)) {
            throw new Error('Quote submission failed');
         }

         submitted.value = true;
         successKey.value = 'quote.form.successMessage';
         return { ok: true, data };
      } catch {
         errorKey.value = 'quote.form.errors.submitError';
         return { ok: false, data: null };
      } finally {
         submitting.value = false;
      }
   }

   return {
      submitting,
      submitted,
      successKey,
      errorKey,
      resetStatus,
      sendQuoteRequest,
   };
}
