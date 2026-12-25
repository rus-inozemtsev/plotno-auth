/**
 * @see https://react-hook-form.com/docs/formprovider
 */
"use client";

import type { ReactNode } from "react";
import { FormProvider } from "react-hook-form";
import type { TObject } from "typebox";
import { submitOnShortcut } from "@/lib/submit-shortcut";
import type { AuthFormState } from "@/lib/use-auth-form";

/** Properties of the form. */
interface FormProps<Schema extends TObject> {
  state: AuthFormState<Schema>;
  /** Classes of the distance between the fields. */
  className: string;
  children: ReactNode;
}

/** Form that passes its state to the fields and is submitted by the button or the keyboard. */
export function Form<Schema extends TObject>({
  state,
  className,
  children,
}: FormProps<Schema>) {
  return (
    <FormProvider {...state.form}>
      <form
        noValidate
        className={`flex flex-col ${className}`}
        method="post"
        onKeyDown={submitOnShortcut}
        onSubmit={(event) => {
          event.preventDefault();
          state.submit();
        }}
      >
        {children}
      </form>
    </FormProvider>
  );
}
