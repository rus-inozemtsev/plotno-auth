/**
 * @see https://react.dev/reference/react/useActionState
 * @see https://react.dev/reference/react/startTransition
 * @see https://react.dev/reference/react-dom/components/form
 */
"use client";

import { type ReactNode, startTransition, useActionState } from "react";

/** Outcome of a form submission. */
export interface FormResult {
  error?: string;
  success?: string;
}

/** Properties of the form. */
interface AuthFormProps {
  submitLabel: string;
  onSubmit: (data: FormData) => Promise<FormResult>;
  children: ReactNode;
}

/** Form that submits its fields, shows the outcome and blocks repeated submission. */
export function AuthForm({ submitLabel, onSubmit, children }: AuthFormProps) {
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
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => submit(data));
      }}
    >
      {children}
      {result.error && (
        <p role="alert" className="text-sm text-danger">
          {result.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full cursor-pointer rounded-lg bg-foreground px-4 py-2.5 font-medium text-background disabled:cursor-default disabled:opacity-60"
      >
        {pending ? "Подождите…" : submitLabel}
      </button>
    </form>
  );
}
