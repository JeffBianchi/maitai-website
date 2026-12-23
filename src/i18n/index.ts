import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import ptBR from './locales/pt-BR.json';
import en from './locales/en.json';
import es from './locales/es.json';
import ptPT from './locales/pt-PT.json';
import fr from './locales/fr.json';

// Available languages config
// Only languages with `enabled: true` appear in the selector
// Set enabled to true once you've translated the file
export const languages = [
    { code: 'pt-BR', name: 'Português (BR)', flag: '🇧🇷', enabled: true },
    { code: 'en', name: 'English', flag: '🇺🇸', enabled: true },
    { code: 'es', name: 'Español', flag: '🇪🇸', enabled: true },
    { code: 'pt-PT', name: 'Português (PT)', flag: '🇵🇹', enabled: true },
    { code: 'fr', name: 'Français', flag: '🇫🇷', enabled: true },
] as const;

export type LanguageCode = (typeof languages)[number]['code'];

const enabledLanguages = languages.filter((l) => l.enabled);

// Check if a language has actual translations (non-empty values)
function hasTranslations(resource: Record<string, unknown>): boolean {
    const json = JSON.stringify(resource);
    // If it's all empty strings, consider it untranslated
    return json.replace(/""/, '').length > json.length * 0.3;
}

const resources: Record<string, { translation: Record<string, unknown> }> = {
    'pt-BR': { translation: ptBR },
};

// Only load others if they have actual translations
if (hasTranslations(en as Record<string, unknown>)) {
    resources['en'] = { translation: en };
}
if (hasTranslations(es as Record<string, unknown>)) {
    resources['es'] = { translation: es };
}
if (hasTranslations(ptPT as Record<string, unknown>)) {
    resources['pt-PT'] = { translation: ptPT };
}
if (hasTranslations(fr as Record<string, unknown>)) {
    resources['fr'] = { translation: fr };
}

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'pt-BR',
        supportedLngs: enabledLanguages.map((l) => l.code),

        detection: {
            order: ['localStorage', 'navigator', 'htmlTag'],
            caches: ['localStorage'],
            lookupLocalStorage: 'maitai-lang',
        },

        interpolation: {
            escapeValue: false,
        },

        react: {
            useSuspense: false,
        },
    });

export default i18n;
