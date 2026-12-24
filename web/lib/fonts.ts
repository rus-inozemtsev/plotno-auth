/**
 * @see https://nextjs.org/docs/app/api-reference/components/font#local-fonts
 */
import localFont from "next/font/local";

/** Typeface of the texts and the headings. */
export const commissioner = localFont({
  src: "../fonts/commissioner.woff2",
  variable: "--font-commissioner",
  weight: "400 700",
  style: "oblique 0deg 12deg",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
