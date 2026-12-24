/**
 * @see https://tailwindcss.com/docs/styling-with-utility-classes
 * @see https://nextjs.org/docs/app/api-reference/functions/use-search-params#prerendering
 */
import { Suspense, type ReactNode } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Logo } from "@/components/Logo";
import { type Locale, localizePath } from "@/lib/locales";

/** Properties of the page. */
interface AuthPageProps {
  locale: Locale;
  /** Path of the page without the language. */
  page: string;
  title: string;
  children: ReactNode;
}

/** Page with the studio header, the language links, a title and the content. */
export function AuthPage({ locale, page, title, children }: AuthPageProps) {
  return (
    <>
      <header className="mx-auto flex w-full max-w-page items-center justify-between px-gutter py-6">
        <a
          className="inline-flex items-center gap-2.5 font-heading text-xl font-semibold tracking-tight"
          href={`https://plotno.by${localizePath(locale, "/")}`}
        >
          <Logo />
          plotno
        </a>
        <Suspense>
          <LanguageSwitcher current={locale} page={page} />
        </Suspense>
      </header>
      <main className="mx-auto w-full max-w-page px-gutter py-16">
        <div className="flex max-w-sm flex-col gap-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>
          {children}
        </div>
      </main>
    </>
  );
}
