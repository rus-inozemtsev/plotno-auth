/**
 * @see https://tailwindcss.com/docs/styling-with-utility-classes
 */
import type { ReactNode } from "react";

/** Centered card with a title that holds the content of a page. */
export function AuthCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6 rounded-2xl border border-line p-8">
        <h1 className="text-2xl font-semibold">{title}</h1>
        {children}
      </div>
    </main>
  );
}
