import { AccountActions } from "@/components/AccountActions";
import { ProductList } from "@/components/ProductList";
import { ProfileForm } from "@/components/ProfileForm";
import type { Locale } from "@/lib/locales";
import type { SessionUser } from "@/lib/session";

/** Settings of the account: the products, the profile, the password and the sign-out. */
export function Profile({
  locale,
  user,
}: {
  locale: Locale;
  user: SessionUser;
}) {
  return (
    <>
      <ProductList />
      <ProfileForm locale={locale} user={user} />
      <AccountActions locale={locale} />
    </>
  );
}
