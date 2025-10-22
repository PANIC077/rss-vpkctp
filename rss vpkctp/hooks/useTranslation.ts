import { useLanguageStore } from '@/store/languageStore';
import { translations } from '@/localization/translations';

export function useTranslation() {
  const { language } = useLanguageStore();
  
  const t = (key: keyof typeof translations.uk) => {
    return translations[language][key] || key;
  };
  
  return { t, language };
}