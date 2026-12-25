/**
 * @see https://react.dev/reference/react/useActionState
 * @see https://react.dev/reference/react/startTransition
 * @see https://react.dev/reference/react-dom/components/form
 */
"use client";

import { type ReactNode, startTransition, useActionState } from "react";
import { Button } from "@/components/Button";
import { FieldError } from "@/components/FieldError";
import { checkFields, type FormError } from "@/lib/error-text";
import { InvalidFieldContext } from "@/lib/invalid-field";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { submitOnShortcut } from "@/lib/submit-shortcut";

/** Outcome of a form submission. */
export interface FormResult extends FormError {
  success?: string;
}

/** Properties of the form. */
interface AuthFormProps {
  locale: Locale;
  submitLabel: string;
  onSubmit: (data: FormData) => Promise<FormResult>;
  children: ReactNode;
}

/** Form that submits its fields, shows the outcome and blocks repeated submission. */
export function AuthForm({
  locale,
  submitLabel,
  onSubmit,
  children,
}: AuthFormProps) {
  const [result, submit, pending] = useActionState<FormResult, HTMLFormElement>(
    async (_previous, form) =>
      checkFields(form, locale) ?? onSubmit(new FormData(form)),
    {},
  );

  if (result.success) {
    return (
      <p
        ref={(message) => message?.focus()}
        className="outline-none"
        role="status"
        tabIndex={-1}
      >
        {result.success}
      </p>
    );
  }

  return (
    <form
      noValidate
      method="post"
      className="flex flex-col gap-5"
      onKeyDown={submitOnShortcut}
      onSubmit={(event) => {
        event.preventDefault();
        if (pending) {
          return;
        }
        const form = event.currentTarget;
        startTransition(() => submit(form));
      }}
    >
      <InvalidFieldContext value={result.invalidField}>
        {children}
      </InvalidFieldContext>
      {result.error && <FieldError text={result.error} />}
      <div className="pt-2">
        <Button type="submit" aria-disabled={pending}>
          {pending ? messages[locale].wait : submitLabel}
        </Button>
      </div>
    </form>
  );
}
