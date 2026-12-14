import { ref } from 'vue';
import { getApiBaseUrl } from '../utils/env';

const API_BASE_URL = getApiBaseUrl();
const CONTACT_API_URL = `${API_BASE_URL}/contact`;

export function useContact() {
   const submitting = ref(false);
   const submitted = ref(false);
   const successKey = ref('');
   const errorKey = ref('');

   function resetStatus() {
      submitted.value = false;
      successKey.value = '';
      errorKey.value = '';
   }

   async function sendContact(payload) {
      resetStatus();
      submitting.value = true;

      try {
         const response = await fetch(CONTACT_API_URL, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               Accept: 'application/json',
            },
            body: JSON.stringify(payload),
         });

         const data = await response.json().catch(() => null);

         if (!response.ok || !data?.ok) {
            throw new Error('Contact submission failed');
         }

         submitted.value = true;
         successKey.value = 'contact.form.successMessage';
         return { ok: true, data };
      } catch {
         errorKey.value = 'contact.form.submitError';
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
      sendContact,
   };
}
