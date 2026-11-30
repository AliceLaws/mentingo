import { SupportedLanguages } from "@repo/shared";
import { EmailContent } from "types";

export const getUserFinishedCourseEmailTranslations = (
  language: SupportedLanguages,
  courseName: string,
  hasCertificate: boolean,
) => {
  const emailContent: Record<SupportedLanguages, EmailContent> = {
    "zh-TW": {
      heading: "已完成課程",
      paragraphs: [
        "恭喜！🏁",
        `你已完成「${courseName}」。${hasCertificate ? "你可以下載證書，並查看建議的後續步驟。" : ""}`,
      ],
      buttonText: hasCertificate ? "下載證書" : "繼續學習",
    },
    en: {
      heading: "Course completed",
      paragraphs: [
        "Congratulations! 🏁",
        `You've completed ${courseName}. ${hasCertificate ? "Your certificate is ready to download; check the recommended next steps." : ""}`,
      ],
      buttonText: hasCertificate ? "DOWNLOAD CERTIFICATE" : "CONTINUE LEARNING",
    },
    pl: {
      heading: "Kurs ukończony",
      paragraphs: [
        "Gratulacje! 🏁",
        `Ukończyłeś(-aś) ${courseName}. ${hasCertificate ? "Certyfikat jest gotowy do pobrania; sprawdź też proponowane ścieżki rozwoju." : ""}`,
      ],
      buttonText: hasCertificate ? "POBIERZ CERTYFIKAT" : "KONTYNUUJ SWOJĄ NAUKĘ",
    },
    de: {
      heading: "Kurs abgeschlossen",
      paragraphs: [
        "Herzlichen Glückwunsch! 🏁",
        `Du hast ${courseName} abgeschlossen. ${hasCertificate ? "Dein Zertifikat steht zum Download bereit; prüfe auch die empfohlenen nächsten Lernschritte." : ""}`,
      ],
      buttonText: hasCertificate ? "ZERTIFIKAT HERUNTERLADEN" : "WEITERLERNEN",
    },
    lt: {
      heading: "Kursas baigtas",
      paragraphs: [
        "Sveikiname! 🏁",
        `Baigei ${courseName}. ${hasCertificate ? "Tavo pažymėjimas paruoštas atsisiuntimui; peržiūrėk ir rekomenduojamus tolesnius mokymosi žingsnius." : ""}`,
      ],
      buttonText: hasCertificate ? "ATSIŲSTI PAŽYMĖJIMĄ" : "TĘSTI MOKYMĄSI",
    },
    cs: {
      heading: "Kurz dokončen",
      paragraphs: [
        "Gratulujeme! 🏁",
        `Dokončil(a) jsi ${courseName}. ${hasCertificate ? "Tvůj certifikát je připraven ke stažení; podívej se také na doporučené další kroky." : ""}`,
      ],
      buttonText: hasCertificate ? "STÁHNOUT CERTIFIKÁT" : "POKRAČOVAT VE STUDIU",
    },
    es: {
      heading: "Curso completado",
      paragraphs: [
        "¡Enhorabuena! 🏁",
        `Has completado ${courseName}. ${hasCertificate ? "Tu certificado está listo para descargar; revisa también los siguientes pasos recomendados." : ""}`,
      ],
      buttonText: hasCertificate ? "DESCARGAR CERTIFICADO" : "CONTINUAR APRENDIENDO",
    },
    fr: {
      heading: "Cours terminé",
      paragraphs: [
        "Félicitations ! 🏁",
        `Vous avez terminé le cours ${courseName}. ${hasCertificate ? "Votre certificat est prêt à être téléchargé ; consultez également les prochaines étapes recommandées." : ""}`,
      ],
      buttonText: hasCertificate ? "TÉLÉCHARGER LE CERTIFICAT" : "CONTINUER À APPRENDRE",
    },
  };

  return emailContent[language];
};
