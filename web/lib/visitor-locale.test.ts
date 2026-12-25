/**
 * @see https://bun.sh/docs/test
 */
import { describe, expect, test } from "bun:test";
import { visitorLocale } from "@/lib/visitor-locale";

/** Selects the language by a set of cookies and a header. */
function select(cookies: Record<string, string>, header: string | null) {
  return visitorLocale((name) => cookies[name], header);
}

describe("visitorLocale", () => {
  test("prefers the remembered choice to the browser", () => {
    expect(select({ language: "be" }, "ru")).toBe("be");
    expect(select({ locale: "be" }, "ru")).toBe("be");
    expect(select({ language: "en" }, "ru")).toBe("en");
  });

  test("prefers the cookie of all products", () => {
    expect(select({ language: "ru", locale: "be" }, null)).toBe("ru");
  });

  test("ignores a cookie with an unknown language", () => {
    expect(select({ language: "pl" }, "ru")).toBe("ru");
  });

  test("takes the first supported language of the browser", () => {
    expect(select({}, "uk-UA,uk;q=0.9,ru;q=0.8,en;q=0.7")).toBe("ru");
    expect(select({}, "en;q=0.5, be-BY")).toBe("be");
    expect(select({}, "ru; q=0, be; q=0.1")).toBe("be");
  });

  test("falls back to English", () => {
    expect(select({}, "pl,de;q=0.9")).toBe("en");
    expect(select({}, "*")).toBe("en");
    expect(select({}, null)).toBe("en");
  });
});
