/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/layout
 * @see https://nextjs.org/docs/app/api-reference/components/font
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-static-params
 */
import type { Metadata, Viewport } from "next";
import { Kurale, Manrope } from "next/font/google";
import { locales } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";
import "../globals.css";

const kurale = Kurale({
  variable: "--font-kurale",
  weight: "400",
  subsets: ["cyrillic", "latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
});

/** Languages for which the pages exist. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { profile } = messages[await pageLocale(params)];
  return {
    title: { default: `${profile.title} — plotno`, template: "%s — plotno" },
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
      className={`${kurale.variable} ${manrope.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
