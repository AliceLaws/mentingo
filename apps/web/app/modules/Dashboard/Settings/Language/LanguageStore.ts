import { DEFAULT_PLATFORM_LANGUAGE, isSupportedLanguage } from "@repo/shared";
import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { SupportedLanguages } from "@repo/shared";

type LanguageStore = {
  language: SupportedLanguages;
  setLanguage: (lang: SupportedLanguages) => void;
  initializeLanguage: (applicationLang?: string | null) => SupportedLanguages;
};

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set, get) => ({
      language: DEFAULT_PLATFORM_LANGUAGE,
      setLanguage: (lang) => set({ language: lang }),
      initializeLanguage: (applicationLang) => {
        const currentState = get();

        if (applicationLang && isSupportedLanguage(applicationLang)) {
          set({ language: applicationLang });
          return applicationLang;
        }

        if (currentState.language && isSupportedLanguage(currentState.language)) {
          return currentState.language;
        }

        set({ language: DEFAULT_PLATFORM_LANGUAGE });
        return DEFAULT_PLATFORM_LANGUAGE;
      },
    }),
    {
      name: "language-storage",
    },
  ),
);
