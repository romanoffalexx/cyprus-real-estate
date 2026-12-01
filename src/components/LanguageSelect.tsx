import { ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES, rememberLanguage } from '../i18n';

export default function LanguageSelect() {
  const { t, i18n } = useTranslation();

  return (
    <div className="relative inline-flex items-center">
      <Globe className="pointer-events-none absolute left-2 w-4 h-4 text-cyprus-navy" aria-hidden="true" />
      <select
        value={i18n.language}
        onChange={(event) => {
          i18n.changeLanguage(event.target.value);
          rememberLanguage(event.target.value);
        }}
        aria-label={t('lang.label')}
        className="appearance-none bg-white border border-cyprus-navy text-cyprus-navy rounded pl-8 pr-7 py-1 text-sm font-medium cursor-pointer focus-visible:ring-2 focus-visible:ring-cyprus-navy focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        {LANGUAGES.map((language) => (
          <option key={language.code} value={language.code}>
            {language.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 w-3.5 h-3.5 text-cyprus-navy" aria-hidden="true" />
    </div>
  );
}
