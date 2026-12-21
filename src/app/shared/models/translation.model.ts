export type TranslationValue =
  | string
  | TranslationDictionary;

export interface TranslationDictionary {
  [key: string]: TranslationValue;
}

export type Language = 'es' | 'en';

export interface LanguageOption {
  code: Language;
  name: string;
  flag: string;
}
