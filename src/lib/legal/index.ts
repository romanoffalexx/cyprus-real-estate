import { cookie as cookieCs, privacy as privacyCs } from './cs';
import { cookie as cookieEn, privacy as privacyEn } from './en';
import { cookie as cookiePl, privacy as privacyPl } from './pl';
import { cookie as cookieRu, privacy as privacyRu } from './ru';
import { cookie as cookieDe, privacy as privacyDe } from './de';
import type { LegalDocument, LegalLanguage } from './types';
import { legalLanguage } from './types';

export * from './types';

const privacyPolicies: Record<LegalLanguage, LegalDocument> = {
  ru: privacyRu,
  en: privacyEn,
  de: privacyDe,
  pl: privacyPl,
  cs: privacyCs,
};

const cookiePolicies: Record<LegalLanguage, LegalDocument> = {
  ru: cookieRu,
  en: cookieEn,
  de: cookieDe,
  pl: cookiePl,
  cs: cookieCs,
};

export function getPrivacyPolicy(language: string | undefined): LegalDocument {
  return privacyPolicies[legalLanguage(language)];
}

export function getCookiePolicy(language: string | undefined): LegalDocument {
  return cookiePolicies[legalLanguage(language)];
}
