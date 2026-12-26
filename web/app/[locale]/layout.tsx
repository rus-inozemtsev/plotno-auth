/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/layout
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-static-params
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata#opengraph
 * @see https://nextjs.org/docs/app/api-reference/components/image#src
 */
import type { Metadata, Viewport } from "next";
import { commissioner } from "@/lib/fonts";
import previewBe from "@/images/preview-be.png";
import previewEn from "@/images/preview-en.png";
import previewRu from "@/images/preview-ru.png";
import { locales } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";
import "../globals.css";

/** Address of the site. */
const SITE_URL = "https://account.plotno.by";

/** Names of the products that use the account. */
const DESCRIPTION = "Sontsa, Vada, Znichka, Dreva, Kolas, Skarb";

/** Picture of the preview card in each language. */
const PREVIEWS = { be: previewBe, en: previewEn, ru: previewRu };

/** Languages for which the pages exist. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = await pageLocale(params);
  const { profile } = messages[locale];
  const { height, src, width } = PREVIEWS[locale];
  return {
    metadataBase: new URL(SITE_URL),
    description: DESCRIPTION,
    openGraph: {
      type: "website",
      siteName: "Plotno",
      images: { alt: "Plotno", height, url: src, width },
    },
    twitter: { card: "summary_large_image" },
    title: { default: profile.title, template: "%s — Plotno" },
    robots: { index: false },
  };
}

export const viewport: Viewport = { themeColor: "#fff7ed" };

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  return (
    <html
      lang={await pageLocale(params)}
      className={`${commissioner.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
