/** Converts validated API operations to the wire shape expected by the authoring service. */
import { BadRequestException } from "@nestjs/common";
import { SUPPORTED_LANGUAGES } from "@repo/shared";

import type { ManualAuthoringOperation } from "./schema/course-authoring-operations.schema";
import type { AuthoringOperation as WireOperation } from "@mentingo/luma-sdk";

/** Preserve the operation discriminant when converting the grouped TypeBox union. */
/** Maps validated Core operation payloads to the generated client wire contract. */
export function toWireAuthoringOperation(operation: ManualAuthoringOperation): WireOperation {
  const { language } = operation;
  if (language === SUPPORTED_LANGUAGES.ZH_TW)
    throw new BadRequestException("courseAuthoring.errors.unsupportedLanguage");

  switch (operation.type) {
    case "lesson.create": {
      if (operation.payload.lessonType === "ai_mentor") {
        if (!operation.payload.judgeConfiguration)
          throw new BadRequestException("courseAuthoring.errors.mentorJudgeRequired");
        return {
          ...operation,
          language,
          type: "lesson.create",
          payload: {
            ...operation.payload,
            judgeConfiguration: operation.payload.judgeConfiguration,
          },
        };
      }
      return { ...operation, language, type: "lesson.create", payload: operation.payload };
    }
    case "lesson.update":
      return { ...operation, language, type: "lesson.update" };
    case "chapter.create":
      return { ...operation, language, type: "chapter.create" };
    case "chapter.update":
      return { ...operation, language, type: "chapter.update" };
    case "chapter.delete":
      return { ...operation, language, type: "chapter.delete" };
    case "lesson.delete":
      return { ...operation, language, type: "lesson.delete" };
    case "chapter.reorder":
      return { ...operation, language, type: "chapter.reorder" };
    case "lesson.reorder":
      return { ...operation, language, type: "lesson.reorder" };
    default:
      return { ...operation, language };
  }
}
