/**
 * @see https://react.dev/reference/react/useActionState
 * @see https://react.dev/reference/react/startTransition
 * @see https://react.dev/reference/react-dom/components/form
 */
"use client";

import { type ReactNode, startTransition, useActionState } from "react";
import { Button } from "@/components/Button";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Outcome of a form submission. */
export interface FormResult {
  error?: string;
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
  const [result, submit, pending] = useActionState<FormResult, FormData>(
    (_previous, data) => onSubmit(data),
    {},
  );

  if (result.success) {
    return <p role="status">{result.success}</p>;
  }

  return (
    <form
      method="post"
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => submit(data));
      }}
    >
      {children}
      {result.error && (
        <p role="alert" className="text-danger">
          {result.error}
        </p>
      )}
      <div className="pt-2">
        <Button type="submit" disabled={pending}>
          {pending ? messages[locale].wait : submitLabel}
        </Button>
      </div>
    </form>
  );
}
