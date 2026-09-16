import { en } from './en';
import { ar } from './ar';
import { tr } from './tr';
import type { SupportedLanguage, TranslationDictionary } from '../types/i18n';

export const dictionaries: Record<SupportedLanguage, TranslationDictionary> = {
  en,
  ar,
  tr
};

export const defaultLang: SupportedLanguage = 'en';
export const supportedLanguages: SupportedLanguage[] = ['en', 'ar', 'tr'];

export function getDictionary(lang: string | null | undefined): TranslationDictionary {
  if (lang && lang in dictionaries) {
    return dictionaries[lang as SupportedLanguage];
  }
  return dictionaries[defaultLang];
}

export function resolveTranslationKey(dict: TranslationDictionary, keyPath: string): any {
  return keyPath.split('.').reduce((obj: any, key: string) => {
    return obj && obj[key] !== undefined ? obj[key] : undefined;
  }, dict);
}
