/**
 * @see https://better-auth.com/docs/authentication/email-password#sign-out
 * @see https://nextjs.org/docs/app/api-reference/components/link
 * @see https://nextjs.org/docs/app/api-reference/functions/use-router
 */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/Button";
import { FieldError } from "@/components/FieldError";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";
import { type Locale, localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Link to the change of the password and the button that ends the session. */
export function AccountActions({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  async function signOut() {
    const result = await authClient.signOut();
    if (result.error) {
      setError(errorText(result.error, locale));
      return;
    }
    router.replace(localizePath(locale, "/sign-in"));
  }

  const { changePassword, profile } = messages[locale];
  return (
    <div className="flex flex-col gap-3 border-t border-line pt-8">
      <div className="flex flex-wrap gap-1">
        <Link
          className="ui-button ui-button-secondary ui-page-size"
          href={localizePath(locale, "/change-password")}
        >
          {changePassword.title}
        </Link>
        <Button
          disabled={pending}
          kind="quiet"
          onClick={() => startTransition(signOut)}
        >
          {profile.signOut}
        </Button>
      </div>
      {error && <FieldError text={error} />}
    </div>
  );
}
