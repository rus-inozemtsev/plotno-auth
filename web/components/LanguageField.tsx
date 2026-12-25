/**
 * @see https://react.dev/reference/react/useId
 */
"use client";

import { useId } from "react";
import type { Locale } from "@/lib/locales";

/** Languages of the products in the order of the buttons, with their own names. */
const languages: [Locale, string][] = [
  ["en", "English"],
  ["be", "Беларуская"],
  ["ru", "Русский"],
];

/** Buttons for choosing the language of the products. */
export function LanguageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Locale | null;
  onChange: (language: Locale) => void;
}) {
  const labelId = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <span id={labelId}>{label}</span>
      <div
        aria-labelledby={labelId}
        className="flex flex-wrap gap-1"
        role="group"
      >
        {languages.map(([language, name]) => (
          <button
            key={language}
            aria-pressed={language === value}
            className={`ui-button ui-button-quiet ui-page-size px-3 ${language === value ? "ui-selected" : ""}`}
            lang={language}
            type="button"
            onClick={() => onChange(language)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
