/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/layout
 * @see https://nextjs.org/docs/app/api-reference/components/font
 */
import type { Metadata, Viewport } from "next";
import { Kurale, Manrope } from "next/font/google";
import "./globals.css";

const kurale = Kurale({
  variable: "--font-kurale",
  weight: "400",
  subsets: ["cyrillic", "latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: { default: "Аккаунт — plotno", template: "%s — plotno" },
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#fff7ed" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${kurale.variable} ${manrope.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
