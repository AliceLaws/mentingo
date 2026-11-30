import type { SupportedLanguages } from "@repo/shared";

export const getCourseChatMentionEmailHeading = (language: SupportedLanguages) =>
  (
    ({
      en: "You were mentioned in course chat",
      pl: "Oznaczono Cię na czacie kursu",
      de: "Du wurdest im Kurschat erwähnt",
      lt: "Buvote paminėti kurso pokalbyje",
      cs: "Byl(a) jste zmíněn(a) v chatu kurzu",
      es: "Te han mencionado en el chat del curso",
      "zh-TW": "有人在課程聊天室提及你",
      fr: "Vous avez été mentionné(e) dans la discussion du cours",
    }) satisfies Record<SupportedLanguages, string>
  )[language];

export const getCourseChatMentionEmailButtonText = (language: SupportedLanguages) =>
  (
    ({
      en: "Open course discussion",
      pl: "Otwórz dyskusję kursu",
      de: "Kursdiskussion öffnen",
      lt: "Atidaryti kurso diskusiją",
      cs: "Otevřít diskuzi kurzu",
      es: "Abrir debate del curso",
      "zh-TW": "開啟課程討論",
      fr: "Ouvrir la discussion du cours",
    }) satisfies Record<SupportedLanguages, string>
  )[language];

export const getCourseChatMentionEmailParagraphs = (
  language: SupportedLanguages,
  params: {
    recipientName: string;
    authorName: string;
    courseName: string;
    messageContent: string;
  },
) => {
  const translations = {
    en: [
      `Hi ${params.recipientName}, ${params.authorName} mentioned you in ${params.courseName}.`,
      `"${params.messageContent}"`,
    ],
    pl: [
      `Cześć ${params.recipientName}, ${params.authorName} oznaczył(a) Cię w kursie ${params.courseName}.`,
      `"${params.messageContent}"`,
    ],
    de: [
      `Hallo ${params.recipientName}, ${params.authorName} hat dich in ${params.courseName} erwähnt.`,
      `"${params.messageContent}"`,
    ],
    lt: [
      `Sveiki, ${params.recipientName}, ${params.authorName} paminėjo jus kurse ${params.courseName}.`,
      `"${params.messageContent}"`,
    ],
    cs: [
      `Ahoj ${params.recipientName}, ${params.authorName} vás zmínil(a) v kurzu ${params.courseName}.`,
      `"${params.messageContent}"`,
    ],
    es: [
      `Hola ${params.recipientName}, ${params.authorName} te ha mencionado en ${params.courseName}.`,
      `"${params.messageContent}"`,
    ],
    "zh-TW": [
      `${params.recipientName}，你好！${params.authorName} 在「${params.courseName}」提及你。`,
      `「${params.messageContent}」`,
    ],
    fr: [
      `Bonjour ${params.recipientName}, ${params.authorName} vous a mentionné(e) dans ${params.courseName}.`,
      `"${params.messageContent}"`,
    ],
  } satisfies Record<SupportedLanguages, string[]>;

  return translations[language];
};
