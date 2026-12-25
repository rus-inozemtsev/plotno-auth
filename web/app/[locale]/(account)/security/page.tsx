/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */
import type { Metadata } from "next";
import { ChangePasswordForm } from "@/components/ChangePasswordForm";
import { SettingsGroup } from "@/components/SettingsGroup";
import { SignOutEverywhere } from "@/components/SignOutEverywhere";
import { requireUserInLocale } from "@/lib/account-user";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/security">): Promise<Metadata> {
  return { title: messages[await pageLocale(params)].account.security };
}

/** Section with the email, the password and the sign-out on all devices. */
export default async function SecurityPage({
  params,
}: PageProps<"/[locale]/security">) {
  const locale = await pageLocale(params);
  const user = await requireUserInLocale(locale, "/security");
  const { account, changePassword, signOutEverywhere } = messages[locale];
  return (
    <>
      <SettingsGroup title={account.email}>
        <p className="break-words text-muted">{user.email}</p>
      </SettingsGroup>
      <SettingsGroup title={changePassword.title}>
        <p className="text-muted">{changePassword.note}</p>
        <ChangePasswordForm locale={locale} />
      </SettingsGroup>
      <SettingsGroup title={signOutEverywhere.title}>
        <p className="text-muted">{signOutEverywhere.note}</p>
        <SignOutEverywhere locale={locale} />
      </SettingsGroup>
    </>
  );
}
