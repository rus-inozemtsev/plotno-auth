/**
 * @see https://better-auth.com/docs/plugins/oauth-provider/sign-in-flow#consent-page
 */
"use client";

import { AuthForm } from "@/components/AuthForm";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Form that allows an application to use the account. */
export function ConsentForm({ locale }: { locale: Locale }) {
  return (
    <AuthForm
      locale={locale}
      submitLabel={messages[locale].consent.submit}
      onSubmit={async () => {
        const { error } = await authClient.oauth2.consent({ accept: true });
        return error ? { error: errorText(error, locale) } : {};
      }}
    >
      {null}
    </AuthForm>
  );
}
