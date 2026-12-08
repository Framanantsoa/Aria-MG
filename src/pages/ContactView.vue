<script setup>
import { reactive, ref, computed } from 'vue';
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from '@lucide/vue';
import SectionBlock from '../components/SectionBlock.vue';

const { t } = useI18n();

useHead({
  title: () => `ARIA — ${t('contact.pageTitle')}`,
  meta: [
    {
      name: 'description',
      content: () => t('contact.pageDesc'),
    },
  ],
});

const contactDetails = computed(() => ({
  email: 'aria.madacom@gmail.com',
  phones: ['+261 32 03 682 18', '+261 34 07 042 09'],
  whatsappNumber: '261320368218',
  address: t('contact.info.addressValue'),
  hours: t('contact.info.hoursValue'),
}));

const whatsappUrl = computed(() => {
  const text = encodeURIComponent(t('contact.whatsappPrefill'));
  return `https://wa.me/${contactDetails.value.whatsappNumber}?text=${text}`;
});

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

async function handleSubmit() {
  errorMessage.value = '';
  submitted.value = false;

  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    errorMessage.value = t('contact.form.requiredError');
    return;
  }

  submitting.value = true;

  try {
    // Remplace cet appel par ton endpoint API si nécessaire (ex. POST /api/contact)
    await new Promise((resolve) => setTimeout(resolve, 600));

    submitted.value = true;
    form.name = '';
    form.company = '';
    form.email = '';
    form.country = '';
    form.phone = '';
    form.message = '';
  } catch {
    errorMessage.value = t('contact.form.submitError');
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div>
    <SectionBlock
      id="contact-page"
      index="01"
      :title="t('contact.pageTitle')"
      :description="t('contact.pageDesc')"
      :bordered="false"
    >
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <!-- Colonne gauche : Coordonnées + WhatsApp -->
        <aside
          class="lg:col-span-5 rounded-3xl bg-base-200/70 border border-base-300/70 p-6 sm:p-8 space-y-6"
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
            <!-- Email -->
            <div class="flex items-start gap-3.5">
              <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0 mt-0.5">
                <Mail class="w-4 h-4" />
              </span>
              <div>
                <p class="text-xs font-bold uppercase tracking-wider opacity-65">
                  {{ t('contact.info.emailLabel') }}
                </p>
                <a
                  :href="`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactDetails.email)}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-medium underline underline-offset-4 hover:text-[#f97316] transition-colors break-all"
                >
                  {{ contactDetails.email }}
                </a>
              </div>
            </div>

            <!-- Téléphones -->
            <div class="flex items-start gap-3.5">
              <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0 mt-0.5">
                <Phone class="w-4 h-4" />
              </span>
              <div>
                <p class="text-xs font-bold uppercase tracking-wider opacity-65">
                  {{ t('contact.info.phoneLabel') }}
                </p>
                <ul class="mt-0.5 space-y-1">
                  <li v-for="phone in contactDetails.phones" :key="phone">
                    <a
                      :href="`tel:${phone.replace(/\s+/g, '')}`"
                      class="font-medium hover:text-[#f97316] transition-colors"
                    >
                      {{ phone }}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Adresse -->
            <div class="flex items-start gap-3.5">
              <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0 mt-0.5">
                <MapPin class="w-4 h-4" />
              </span>
              <div>
                <p class="text-xs font-bold uppercase tracking-wider opacity-65">
                  {{ t('contact.info.addressLabel') }}
                </p>
                <p class="font-medium mt-0.5">
                  {{ contactDetails.address }}
                </p>
              </div>
            </div>

            <!-- Horaires -->
            <div class="flex items-start gap-3.5">
              <span class="p-2.5 rounded-xl bg-[#f97316]/15 text-[#f97316] shrink-0 mt-0.5">
                <Clock class="w-4 h-4" />
              </span>
              <div>
                <p class="text-xs font-bold uppercase tracking-wider opacity-65">
                  {{ t('contact.info.hoursLabel') }}
                </p>
                <p class="font-medium mt-0.5">
                  {{ contactDetails.hours }}
                </p>
              </div>
            </div>
          </div>

          <!-- Bouton WhatsApp -->
          <div class="pt-2 border-t border-base-300/70">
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

        <!-- Colonne droite : Formulaire de message -->
        <div
          class="lg:col-span-7 rounded-3xl bg-base-100 border border-base-200 shadow-sm p-6 sm:p-8"
        >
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
      </div>
    </SectionBlock>
  </div>
</template>
