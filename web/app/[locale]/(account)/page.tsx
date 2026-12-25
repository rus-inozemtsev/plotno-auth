/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page
 */
import { ProfileForm } from "@/components/ProfileForm";
import { requireUserInLocale } from "@/lib/account-user";
import { pageLocale } from "@/lib/page-locale";

/** Section with the avatar, the name and the language. */
export default async function GeneralPage({ params }: PageProps<"/[locale]">) {
  const locale = await pageLocale(params);
  const user = await requireUserInLocale(locale, "/");
  return (
    <section>
      <ProfileForm key={user.email} locale={locale} user={user} />
    </section>
  );
}
