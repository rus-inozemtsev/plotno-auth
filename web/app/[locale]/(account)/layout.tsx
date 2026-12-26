/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/layout
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-viewport#theme-color
 */
import type { Viewport } from "next";
import { Shell } from "@/components/Shell";
import { DARK_SCHEME } from "@/lib/account-theme";
import { pageLocale } from "@/lib/page-locale";
import { getSessionUser } from "@/lib/session";

export const viewport: Viewport = {
  themeColor: [{ color: "#0a0a0a", media: DARK_SCHEME }, { color: "#fff7ed" }],
};

/**
 * Frame around the sections of the account.
 *
 * - renders the section alone for a visitor without a session, and the section opens the sign-in
 */
export default async function AccountLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await pageLocale(params);
  const user = await getSessionUser();
  if (!user) {
    return children;
  }
  return (
    <Shell locale={locale} user={user}>
      {children}
    </Shell>
  );
}
