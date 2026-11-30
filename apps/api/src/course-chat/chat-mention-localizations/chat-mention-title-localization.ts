import type { SupportedLanguages } from "@repo/shared/";

export function getLocalizedUserMentionTitleAnnouncement(mentioningUserFullName: string) {
  const title: Record<SupportedLanguages, string> = {
    en: `${mentioningUserFullName} mentioned you`,
    pl: `${mentioningUserFullName} wspomniał o Tobie`,
    de: `${mentioningUserFullName} hat dich erwähnt`,
    lt: `${mentioningUserFullName} paminėjo jus`,
    cs: `${mentioningUserFullName} vás zmínil`,
    es: `${mentioningUserFullName} te mencionó`,
    "zh-TW": `${mentioningUserFullName} 提及了你`,
    fr: `${mentioningUserFullName} vous a mentionné(e)`,
  };
  return title;
}
