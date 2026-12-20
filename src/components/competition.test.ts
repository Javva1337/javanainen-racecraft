import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { KWC } from "@/lib/site";
import { Nations } from "./Nations";
import { Worlds } from "./Worlds";

beforeEach(() => {
  vi.stubGlobal("React", React);
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

for (const lang of ["sv", "en"] as const) {
  test(`Nations Cup (${lang}): live only during the team event`, () => {
    for (const now of [KWC.nationsCupStart - 1, KWC.nationsCupDraw + 1, KWC.nationsCupEnd]) {
      vi.setSystemTime(now);
      const html = renderToStaticMarkup(React.createElement(Nations, { lang }));
      expect(html.includes("livetiming")).toBe(now >= KWC.nationsCupStart && now < KWC.nationsCupEnd);
      expect(html.includes(KWC.nationsCupResult2026[lang])).toBe(now >= KWC.nationsCupEnd);
    }
  });
  test(`Worlds (${lang}): only the archive shows final standings`, () => {
    for (const now of [KWC.vmStart - 1, KWC.nationsCupEnd + 1, KWC.vmEnd]) {
      vi.setSystemTime(now);
      const html = renderToStaticMarkup(React.createElement(Worlds, { lang }));
      expect(html.includes("livetiming")).toBe(now >= KWC.vmStart && now < KWC.vmEnd);
      expect(html.includes('id="recap-heading"')).toBe(now >= KWC.vmEnd);
    }
  });
}
