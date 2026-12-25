/**
 * @see https://react.dev/reference/react-dom/components/input
 * @see https://react.dev/reference/react/useId
 * @see https://react.dev/reference/react/useEffect
 */
"use client";

import { type ComponentProps, use, useEffect, useId, useRef } from "react";
import { FieldError } from "@/components/FieldError";
import { InvalidFieldContext } from "@/lib/invalid-field";

/**
 * Text input with a label.
 *
 * - shows the error of the form under the input to which it refers
 * - moves the focus to this input
 */
export function Field({
  label,
  ...input
}: ComponentProps<"input"> & { label: string; name: string }) {
  const errorId = useId();
  const invalid = use(InvalidFieldContext);
  const error = invalid?.name === input.name ? invalid.error : undefined;
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (invalid?.name === input.name) {
      field.current?.focus();
    }
  }, [invalid, input.name]);

  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex flex-col gap-1.5">
        <span>{label}</span>
        <input
          ref={field}
          required
          aria-describedby={error && errorId}
          aria-invalid={Boolean(error)}
          className="ui-field ui-page-size"
          {...input}
        />
      </label>
      {error && <FieldError id={errorId} text={error} />}
    </div>
  );
}
