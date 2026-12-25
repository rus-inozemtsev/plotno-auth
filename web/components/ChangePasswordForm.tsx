/**
 * @see https://better-auth.com/docs/concepts/users-accounts#change-password
 */
"use client";

import { BusyButton } from "@/components/BusyButton";
import { Field } from "@/components/Field";
import { Form } from "@/components/Form";
import { authClient } from "@/lib/auth-client";
import { changePasswordSchema } from "@/lib/form-schemas";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { showToast } from "@/lib/toast";
import { useAuthForm } from "@/lib/use-auth-form";

/** Form for changing the password of the signed-in user. It is cleared after the change. */
export function ChangePasswordForm({ locale }: { locale: Locale }) {
  const { changePassword, profile, resetPassword } = messages[locale];
  const state = useAuthForm({
    schema: changePasswordSchema,
    shouldClear: true,
    onSubmit: async (values) => {
      const { error } = await authClient.changePassword({
        ...values,
        revokeOtherSessions: true,
      });
      if (error) {
        return error;
      }
      showToast({ kind: "passwordChanged" });
    },
    onError: (error) => showToast({ kind: "failed", error }),
  });
  return (
    <Form className="gap-4" state={state}>
      <Field
        autoComplete="current-password"
        label={changePassword.currentPassword}
        locale={locale}
        name="currentPassword"
        type="password"
      />
      <Field
        autoComplete="new-password"
        hint={changePassword.requirement}
        label={changePassword.newPassword}
        locale={locale}
        name="newPassword"
        type="password"
      />
      <BusyButton
        busyLabel={profile.saving}
        isBusy={state.form.formState.isSubmitting}
        label={resetPassword.submit}
        type="submit"
      />
    </Form>
  );
}
