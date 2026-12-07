import { SUPPORTED_LANGUAGES, SYSTEM_ROLE_SLUGS } from "@repo/shared";
import { afterEach, describe, expect, it, vi } from "vitest";

import i18n from "i18n";
import { getRoleLabel } from "~/modules/Admin/Users/utils/getRoleLabel";
import { useLanguageStore } from "~/modules/Dashboard/Settings/Language/LanguageStore";

import { detectBrowserLanguage } from "./browser-language";
import { getDateLocale } from "./getDateLocale";

describe("browser interface language", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    ["zh-TW", "zh-TW"],
    ["zh-tw", "zh-TW"],
    ["zh-Hant-TW", "zh-TW"],
    ["zh-CN", "en"],
    ["pl-PL", "pl"],
  ])("resolves %s to %s", (language, expected) => {
    vi.stubGlobal("navigator", { language });

    expect(detectBrowserLanguage()).toBe(expected);
  });

  it("uses the Taiwan Chinese date locale", () => {
    expect(getDateLocale("zh-TW").code).toBe("zh-TW");
  });
});

describe("Traditional Chinese interface translations", () => {
  const translate = i18n.getFixedT("zh-TW");

  it("shows the native name from the English interface", () => {
    expect(i18n.getFixedT("en")("common.languages.zh-TW")).toBe("繁體中文（台灣）");
  });

  it("localizes the new navigation, quiz grading, and discussion labels", () => {
    expect(translate("navigationSideBar.skipToContent")).toBe("跳至主要內容");
    expect(translate("quizGrading.title")).toBe("測驗批改");
    expect(translate("quizGrading.status.pending")).toBe("待批改");
    expect(translate("quizGrading.filters.allCourses")).toBe("所有課程");
    expect(translate("quizGrading.points", { points: 8, max: 10 })).toBe("分數：8／10");
    expect(translate("forum.courseDiscussions.messages", { count: 3 })).toBe("3 則訊息");
    expect(translate("directorySync.form.scopeTypes.groups")).toBe("選取群組的成員");
  });

  it("uses Taiwanese wording and interpolates counts", () => {
    expect(translate("dashboardHome.title")).toBe("我的儀表板");
    expect(translate("learningPathsView.hero.coursesCount", { count: 1 })).toBe("1 門課程");
    expect(translate("learningPathsView.hero.coursesCount", { count: 4 })).toBe("4 門課程");
  });

  it("localizes an existing trainer role even when it cannot be assigned", () => {
    const assignableRoles = [
      { id: "student-id", slug: SYSTEM_ROLE_SLUGS.STUDENT, name: "Student", isSystem: true },
    ];

    expect(getRoleLabel(SYSTEM_ROLE_SLUGS.TRAINER, translate, assignableRoles)).toBe("講師");
    expect(getRoleLabel(SYSTEM_ROLE_SLUGS.STUDENT, translate, assignableRoles)).toBe("學員");
  });

  it("preserves display names for custom roles and falls back to unknown role identifiers", () => {
    const customRoles = [
      { id: "custom-id", slug: SYSTEM_ROLE_SLUGS.TRAINER, name: "區域培訓人員", isSystem: false },
    ];

    expect(getRoleLabel(SYSTEM_ROLE_SLUGS.TRAINER, translate, customRoles)).toBe("區域培訓人員");
    expect(getRoleLabel("constructor", translate, customRoles)).toBe("constructor");
  });
});

describe("platform interface language", () => {
  afterEach(() => useLanguageStore.setState(useLanguageStore.getInitialState()));

  it("starts with Traditional Chinese for a fresh visitor", () => {
    expect(useLanguageStore.getInitialState().language).toBe(SUPPORTED_LANGUAGES.ZH_TW);
    expect(useLanguageStore.getState().initializeLanguage()).toBe(SUPPORTED_LANGUAGES.ZH_TW);
  });

  it("preserves a browser preference and gives priority to the signed-in user's language", () => {
    const { initializeLanguage, setLanguage } = useLanguageStore.getState();
    setLanguage(SUPPORTED_LANGUAGES.EN);
    expect(initializeLanguage()).toBe(SUPPORTED_LANGUAGES.EN);
    expect(initializeLanguage(SUPPORTED_LANGUAGES.PL)).toBe(SUPPORTED_LANGUAGES.PL);
  });
});
