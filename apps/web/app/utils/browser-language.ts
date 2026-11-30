import { isSupportedLanguage, SUPPORTED_LANGUAGES, type SupportedLanguages } from "@repo/shared";

export { isSupportedLanguage };
export type SupportedLanguage = SupportedLanguages;

export function detectBrowserLanguage(): SupportedLanguage {
  if (typeof navigator === "undefined") {
    return SUPPORTED_LANGUAGES.EN;
  }

  const browserLang =
    navigator.language || (navigator as Navigator & { userLanguage?: string }).userLanguage;
  const normalized = browserLang?.toLowerCase() ?? "";
  const exactLocale = Object.values(SUPPORTED_LANGUAGES).find(
    (language) => language.toLowerCase() === normalized,
  );

  if (exactLocale) return exactLocale;
  if (normalized === "zh-hant" || normalized.startsWith("zh-hant-")) {
    return SUPPORTED_LANGUAGES.ZH_TW;
  }

  const [language] = normalized.split("-");
  return isSupportedLanguage(language) ? language : SUPPORTED_LANGUAGES.EN;
}
