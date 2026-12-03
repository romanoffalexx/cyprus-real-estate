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

export const PRIVACY_POLICY_VERSION = '2027-01-01';
export const PRIVACY_EMAIL = 'extra-estate@seznam.cz';
export const OPERATOR_ADDRESS = 'Česká republika, Thámova 221/7, Karlín, 186 00 Praha 8';

const LEGAL_LANGUAGES: LegalLanguage[] = ['ru', 'en', 'de', 'pl', 'cs'];

export function legalLanguage(language: string | undefined): LegalLanguage {
  const code = (language || '').toLowerCase().slice(0, 2) as LegalLanguage;
  return LEGAL_LANGUAGES.includes(code) ? code : 'en';
}
