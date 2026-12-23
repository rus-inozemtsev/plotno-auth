/**
 * @see https://nextjs.org/docs/app/api-reference/functions/redirect
 */
import { redirect } from "next/navigation";
import { AuthPage } from "@/components/AuthPage";
import { Profile } from "@/components/Profile";
import { localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";
import { getSessionUser } from "@/lib/session";

/** Profile page. Visitors without a session are sent to the sign-in page. */
export default async function ProfilePage({ params }: PageProps<"/[locale]">) {
  const locale = await pageLocale(params);
  const user = await getSessionUser();
  if (!user) {
    redirect(localizePath(locale, "/sign-in"));
  }
  return (
    <AuthPage locale={locale} page="/" title={messages[locale].profile.title}>
      <Profile locale={locale} user={user} />
    </AuthPage>
  );
}
