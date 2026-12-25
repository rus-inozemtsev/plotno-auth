/**
 * @see https://react-hook-form.com/docs/useformcontext
 * @see https://react-hook-form.com/docs/useformstate
 * @see https://react.dev/reference/react/useId
 * @see https://www.w3.org/WAI/tutorials/forms/notifications/
 */
"use client";

import { useId } from "react";
import { useFormContext, useFormState } from "react-hook-form";
import { FieldError } from "@/components/FieldError";
import { fieldErrorText } from "@/lib/error-text";
import type { Locale } from "@/lib/locales";

/** Properties of the field. */
interface FieldProps {
  locale: Locale;
  name: string;
  label: string;
  /** Requirement for the value under the label. */
  hint?: string;
  type?: "email" | "password" | "text";
  autoComplete: string;
  /** Receives the text after every input. */
  onInput?: (value: string) => void;
}

/**
 * Text field of a form.
 *
 * - shows the label, the hint, the input and the error in this order
 * - keeps the value and the focus while the form is submitted
 */
export function Field({
  locale,
  name,
  label,
  hint,
  type = "text",
  autoComplete,
  onInput,
}: FieldProps) {
  const id = useId();
  const { control, register } = useFormContext();
  const { errors, isSubmitting } = useFormState({ control });
  const reason = errors[name]?.type;
  const descriptions = [hint && `${id}-hint`, reason && `${id}-error`];
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p className="text-muted" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      <input
        {...register(name, {
          onChange: (event) => onInput?.(event.target.value),
        })}
        required
        aria-describedby={descriptions.filter(Boolean).join(" ") || undefined}
        aria-disabled={isSubmitting}
        aria-invalid={Boolean(reason)}
        autoComplete={autoComplete}
        className="ui-field ui-page-size aria-disabled:opacity-50"
        id={id}
        readOnly={isSubmitting}
        type={type}
      />
      {reason && (
        <FieldError
          id={`${id}-error`}
          text={fieldErrorText(name, String(reason), locale)}
        />
      )}
    </div>
  );
}
