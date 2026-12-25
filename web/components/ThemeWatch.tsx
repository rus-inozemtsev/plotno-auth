/**
 * @see https://react.dev/reference/react/useLayoutEffect
 */
"use client";

import { useLayoutEffect } from "react";
import { watchTheme } from "@/lib/account-theme";

/** Keeps the colors of the account pages in line with the system. */
export function ThemeWatch() {
  useLayoutEffect(watchTheme, []);
  return null;
}
