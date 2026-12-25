/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/layout
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-viewport#theme-color
 */
import type { Viewport } from "next";
import { Shell } from "@/components/Shell";
import { requireUser } from "@/lib/account-user";
import { DARK_SCHEME } from "@/lib/account-theme";
import { pageLocale } from "@/lib/page-locale";

export const viewport: Viewport = {
  themeColor: [{ color: "#0a0a0a", media: DARK_SCHEME }, { color: "#fff7ed" }],
};

/** Frame around the sections of the account. */
export default async function AccountLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await pageLocale(params);
  return (
    <Shell locale={locale} user={await requireUser(locale)}>
      {children}
    </Shell>
  );
}
