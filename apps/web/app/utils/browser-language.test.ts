import { afterEach, describe, expect, it, vi } from "vitest";

import i18n from "i18n";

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

  it("uses Taiwanese wording and interpolates counts", () => {
    expect(translate("dashboardHome.title")).toBe("我的儀表板");
    expect(translate("learningPathsView.hero.coursesCount", { count: 1 })).toBe("1 門課程");
    expect(translate("learningPathsView.hero.coursesCount", { count: 4 })).toBe("4 門課程");
  });
});
