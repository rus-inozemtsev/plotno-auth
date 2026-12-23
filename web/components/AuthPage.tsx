/**
 * @see https://tailwindcss.com/docs/styling-with-utility-classes
 */
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";

/** Page with the studio header, a title and the content. */
export function AuthPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="mx-auto w-full max-w-2xl px-6 py-6">
        <a
          className="inline-flex items-center gap-2.5 font-heading text-xl font-semibold tracking-tight"
          href="https://plotno.by"
        >
          <Logo />
          plotno
        </a>
      </header>
      <main className="mx-auto w-full max-w-2xl px-6 py-16">
        <div className="flex max-w-sm flex-col gap-8">
          <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
          {children}
        </div>
      </main>
    </>
  );
}
