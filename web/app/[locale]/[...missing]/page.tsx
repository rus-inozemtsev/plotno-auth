/**
 * @see https://nextjs.org/docs/app/api-reference/functions/not-found
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { messages } from "@/lib/messages";
import { pageLocale } from "@/lib/page-locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[...missing]">): Promise<Metadata> {
  return { title: messages[await pageLocale(params)].notFound.title };
}

/** Shows the "not found" page of the language for every unknown address. */
export default function MissingPage() {
  notFound();
}
