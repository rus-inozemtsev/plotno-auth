/**
 * @see https://react.dev/reference/rsc/use-client
 */
"use client";

import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { useSection } from "@/lib/sections";

/** Heading with the name of the open section. */
export function SectionTitle({ locale }: { locale: Locale }) {
  return (
    <h1 className="truncate font-medium">
      {messages[locale].account[useSection()]}
    </h1>
  );
}
