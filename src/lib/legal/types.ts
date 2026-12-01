export type LegalLanguage = 'ru' | 'en' | 'de' | 'pl' | 'cs';

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocument {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const PRIVACY_POLICY_VERSION = '2026-11-24';
export const PRIVACY_EMAIL = 'info@express-travel.com';
export const OPERATOR_ADDRESS = 'Česká Republika, Praha, Stodulky, Radounova 2681/24, 155 00';

const LEGAL_LANGUAGES: LegalLanguage[] = ['ru', 'en', 'de', 'pl', 'cs'];

export function legalLanguage(language: string | undefined): LegalLanguage {
  const code = (language || '').toLowerCase().slice(0, 2) as LegalLanguage;
  return LEGAL_LANGUAGES.includes(code) ? code : 'en';
}
