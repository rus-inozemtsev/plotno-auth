/**
 * @see https://bun.com/docs/test/writing
 */
import { expect, test } from "bun:test";
import { errorCode } from "./error-code";

test.each([
  ["required", undefined],
  ["type", null],
  ["minLength", ""],
  ["format", ""],
  ["pattern", "   "],
])("reports a missing value for %s", (keyword, value) => {
  expect(errorCode(keyword, value)).toBe("required");
});

test("tells a short text from a missing one", () => {
  expect(errorCode("minLength", "abc")).toBe("tooShort");
});

test("reports a short text of spaces as short", () => {
  expect(errorCode("minLength", "   ")).toBe("tooShort");
});

test("reports a long text", () => {
  expect(errorCode("maxLength", "abc")).toBe("tooLong");
});

test.each(["format", "pattern", "type", "~refine"])(
  "reports any other keyword as invalid: %s",
  (keyword) => {
    expect(errorCode(keyword, "abc")).toBe("invalid");
  },
);
