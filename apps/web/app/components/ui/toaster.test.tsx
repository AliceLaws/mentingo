import { render, screen } from "@testing-library/react";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { expect, it } from "vitest";

import translation from "~/locales/zh-TW/translation.json";

import { Toaster } from "./toaster";

it("localizes the notification region and keeps its keyboard shortcut", async () => {
  const i18n = createInstance();
  await i18n.init({ lng: "zh-TW", resources: { "zh-TW": { translation } } });

  render(
    <I18nextProvider i18n={i18n}>
      <Toaster />
    </I18nextProvider>,
  );

  expect(screen.getByRole("region", { name: "通知 (F8)" })).toBeInTheDocument();
});
