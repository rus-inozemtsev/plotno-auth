/**
 * @see https://tailwindcss.com/docs/styling-with-utility-classes
 * @see https://nextjs.org/docs/app/api-reference/functions/use-search-params#prerendering
 */
import { Suspense, type ReactNode } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Logo } from "@/components/Logo";
import { Toaster } from "@/components/Toaster";
import { type Locale, localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { STUDIO_URL } from "@/lib/studio";
import { TOUCH_AREA } from "@/lib/styles";

/** Sections of the website of the studio in the order of the header. */
const sections = ["docs", "pricing", "blog"] as const;

/** Properties of the page. */
interface AuthPageProps {
  locale: Locale;
  /** Path of the page without the language. */
  page: string;
  title: string;
  children: ReactNode;
}

/**
 * Page with the studio header, a title and the content.
 *
 * - shows the name and the sections of the website of the studio
 * - moves the sections to the second row on a narrow screen
 * - shows the languages at the opposite edge
 */
export function AuthPage({ locale, page, title, children }: AuthPageProps) {
  const texts = messages[locale];
  return (
    <>
      <header className="mx-auto flex w-full max-w-page flex-wrap items-center gap-x-8 gap-y-4 px-gutter py-6">
        <a
          className="inline-flex h-10 items-center gap-2.5 font-heading text-xl font-semibold tracking-tight pointer-coarse:h-touch"
          href={`${STUDIO_URL}${localizePath(locale, "/")}`}
        >
          <Logo />
          Plotno
        </a>
        <nav
          aria-label={texts.navigation}
          className="flex gap-6 text-base lowercase max-md:order-last max-md:w-full"
        >
          {sections.map((section) => (
            <a
              key={section}
              className={`underline-offset-4 hover:underline ${TOUCH_AREA}`}
              href={`${STUDIO_URL}${localizePath(locale, `/${section}`)}`}
            >
              {texts.sections[section]}
            </a>
          ))}
        </nav>
        <Suspense>
          <LanguageSwitcher current={locale} page={page} />
        </Suspense>
      </header>
      <main className="mx-auto w-full max-w-page px-gutter py-16">
        <div className="flex max-w-sm flex-col gap-8">
          <h1 className="text-2xl font-semibold tracking-tight xs:text-3xl sm:text-4xl">
            {title}
          </h1>
          {children}
        </div>
      </main>
      <Toaster locale={locale} position="fixed" />
    </>
  );
}
