import { ANNOUNCEMENT_EMAIL_TEMPLATES } from "@repo/shared";

import type { AnnouncementEmailTemplate, SupportedLanguages } from "@repo/shared";

export const LIVE_TRAINING_REMINDER_OFFSET_MINUTES = 15;

export const LIVE_TRAINING_ANNOUNCEMENT_TITLES = {
  [ANNOUNCEMENT_EMAIL_TEMPLATES.LIVE_TRAINING_REMINDER]: {
    en: "Live Training starts soon",
    pl: "Szkolenie na żywo rozpocznie się wkrótce",
    de: "Live-Schulung beginnt bald",
    lt: "Tiesioginiai mokymai netrukus prasidės",
    cs: "Živé školení brzy začne",
    es: "La formación en vivo comenzará pronto",
    "zh-TW": "直播培訓即將開始",
    fr: "La formation en direct commence bientôt",
  },
  [ANNOUNCEMENT_EMAIL_TEMPLATES.LIVE_TRAINING_STARTED]: {
    en: "Live Training has started",
    pl: "Szkolenie na żywo rozpoczęło się",
    de: "Live-Schulung hat begonnen",
    lt: "Tiesioginiai mokymai prasidėjo",
    cs: "Živé školení začalo",
    es: "La formación en vivo ha comenzado",
    "zh-TW": "直播培訓已開始",
    fr: "La formation en direct a commencé",
  },
  [ANNOUNCEMENT_EMAIL_TEMPLATES.LIVE_TRAINING_ENDED]: {
    en: "Live Training has ended",
    pl: "Szkolenie na żywo zakończyło się",
    de: "Live-Schulung wurde beendet",
    lt: "Tiesioginiai mokymai baigėsi",
    cs: "Živé školení skončilo",
    es: "La formación en vivo ha finalizado",
    "zh-TW": "直播培訓已結束",
    fr: "La formation en direct est terminée",
  },
  [ANNOUNCEMENT_EMAIL_TEMPLATES.DEFAULT]: {
    en: "Announcement",
    pl: "Ogłoszenie",
    de: "Ankündigung",
    lt: "Pranešimas",
    cs: "Oznámení",
    es: "Anuncio",
    "zh-TW": "公告",
    fr: "Annonce",
  },
} satisfies Record<AnnouncementEmailTemplate, Record<SupportedLanguages, string>>;
