/**
 * @see https://react-hook-form.com/docs/usecontroller
 * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-pressed
 */
"use client";

import { useId } from "react";
import { useController, useFormState } from "react-hook-form";
import type { Locale } from "@/lib/locales";

/** Languages of the products with their own names. */
const languages: [Locale, string][] = [
  ["en", "English"],
  ["be", "Беларуская"],
  ["ru", "Русский"],
];

/** Properties of the choice. */
interface LanguageFieldProps {
  name: string;
  label: string;
  hint: string;
  onChoose: (language: Locale) => void;
}

/** Buttons for choosing the language of the products. */
export function LanguageField({
  name,
  label,
  hint,
  onChoose,
}: LanguageFieldProps) {
  const id = useId();
  const { field } = useController({ name });
  const { isSubmitting } = useFormState();
  return (
    <div className="flex flex-col gap-1.5">
      <span id={`${id}-label`}>{label}</span>
      <p className="text-muted" id={`${id}-hint`}>
        {hint}
      </p>
      <div
        aria-describedby={`${id}-hint`}
        aria-labelledby={`${id}-label`}
        className="flex h-control w-max max-w-full rounded-control border border-field bg-surface pointer-coarse:h-touch"
        role="group"
      >
        {languages.map(([language, text]) => (
          <button
            key={language}
            aria-disabled={isSubmitting}
            aria-pressed={language === field.value}
            className={`ui-button ui-button-quiet h-full rounded-md border-0 px-3 ${language === field.value ? "ui-selected" : ""}`}
            lang={language}
            type="button"
            onClick={() => {
              if (!isSubmitting) {
                field.onChange(language);
                onChoose(language);
              }
            }}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
