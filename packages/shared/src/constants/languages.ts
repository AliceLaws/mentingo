export const SUPPORTED_LANGUAGES = {
  EN: "en",
  PL: "pl",
  DE: "de",
  LT: "lt",
  CS: "cs",
  ES: "es",
  FR: "fr",
  ZH_TW: "zh-TW",
} as const;

export type SupportedLanguages = (typeof SUPPORTED_LANGUAGES)[keyof typeof SUPPORTED_LANGUAGES];

export const DEFAULT_PLATFORM_LANGUAGE = SUPPORTED_LANGUAGES.ZH_TW;

const SUPPORTED_LANGUAGE_VALUES = new Set<string>(Object.values(SUPPORTED_LANGUAGES));

export const isSupportedLanguage = (language: string): language is SupportedLanguages =>
  SUPPORTED_LANGUAGE_VALUES.has(language);
