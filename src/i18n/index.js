import { createI18n } from 'vue-i18n';
import fr from './fr.json';
import en from './en.json';

const savedLocale = localStorage.getItem('aria_locale') || 'fr';
document.documentElement.setAttribute('lang', savedLocale);

const i18n = createI18n({
    legacy: false,
    locale: savedLocale,
    fallbackLocale: 'fr',
    messages: { fr, en, },
});

export default i18n;
