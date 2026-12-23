/**
 * @see https://better-auth.com/docs/concepts/client#hooks
 * @see https://nextjs.org/docs/app/api-reference/functions/use-router
 */
"use client";

import { useRouter } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { authClient } from "@/lib/auth-client";
import { errorText } from "@/lib/error-text";
import { type Locale, localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import type { SessionUser } from "@/lib/session";

/** Data of the signed-in user and the sign-out button. */
export function Profile({
  locale,
  user,
}: {
  locale: Locale;
  user: SessionUser;
}) {
  const { fields, profile } = messages[locale];
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const { name, email } = session?.user ?? user;

  return (
    <>
      <dl className="space-y-3">
        <div>
          <dt className="text-base text-muted">{fields.name}</dt>
          <dd>{name}</dd>
        </div>
        <div>
          <dt className="text-base text-muted">{fields.email}</dt>
          <dd className="break-words">{email}</dd>
        </div>
      </dl>
      <AuthForm
        locale={locale}
        submitLabel={profile.signOut}
        onSubmit={async () => {
          const { error } = await authClient.signOut();
          if (error) {
            return { error: errorText(error, locale) };
          }
          router.replace(localizePath(locale, "/sign-in"));
          return {};
        }}
      >
        {null}
      </AuthForm>
    </>
  );
}
