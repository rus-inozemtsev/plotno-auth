/**
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */
import Link from "next/link";
import type { ComponentProps } from "react";

/** Underlined link to another page. */
export function TextLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      className="underline underline-offset-4 hover:text-red-700"
      {...props}
    />
  );
}
