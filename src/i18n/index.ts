import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import cs from './locales/cs.json';
import de from './locales/de.json';
import en from './locales/en.json';
import pl from './locales/pl.json';
import ru from './locales/ru.json';

// Необходимое хранилище: сохраняет выбор языка, сделанный посетителем вручную.
export const LANGUAGE_STORAGE_KEY = 'site-language';

export const LANGUAGES = [
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
  { code: 'pl', label: 'Polski' },
  { code: 'cs', label: 'Čeština' },
];

const SUPPORTED = LANGUAGES.map((language) => language.code);

function isSupported(code: string | null | undefined): code is string {
  return !!code && SUPPORTED.includes(code);
}

function readStoredLanguage(): string | null {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function rememberLanguage(code: string): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    // Приватный режим браузера: язык действует до перезагрузки страницы.
  }
}

function detectLanguage(): string {
  const stored = readStoredLanguage();
  if (isSupported(stored)) return stored;
  const tags = typeof navigator === 'undefined' ? [] : [...(navigator.languages || []), navigator.language];
  for (const tag of tags) {
    const code = tag?.toLowerCase().slice(0, 2);
    if (isSupported(code)) return code;
  }
  return 'ru';
}

i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    en: { translation: en },
    de: { translation: de },
    pl: { translation: pl },
    cs: { translation: cs },
  },
  lng: detectLanguage(),
  fallbackLng: 'en',
  supportedLngs: SUPPORTED,
  interpolation: {
    escapeValue: false,
  },
});

function applyDocumentLanguage(code: string) {
  document.documentElement.lang = isSupported(code) ? code : 'en';
}

applyDocumentLanguage(i18n.language);
i18n.on('languageChanged', applyDocumentLanguage);

export default i18n;
