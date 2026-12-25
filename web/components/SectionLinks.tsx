/**
 * @see https://nextjs.org/docs/app/api-reference/components/link
 * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current
 */
"use client";

import Link from "next/link";
import { Icon } from "@/components/Icon";
import { type Locale, localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { sections, useSection } from "@/lib/sections";

/** Styles of a link in each place. */
const PLACES = {
  sidebar: {
    link: "h-8 gap-2.5 px-2 hover:bg-hover hover:text-foreground aria-[current]:bg-selected compact:size-8 compact:justify-center compact:px-0",
    icon: "size-4",
    name: "truncate compact:sr-only",
  },
  bottomBar: {
    link: "h-14 min-w-0 flex-1 flex-col justify-center gap-0.5 text-xs",
    icon: "size-5",
    name: "max-w-full truncate",
  },
};

/** Properties of the links. */
interface SectionLinksProps {
  locale: Locale;
  /** Whether the links are in the side panel or in the bar of a phone. */
  place: keyof typeof PLACES;
}

/** Links to the sections of the account. */
export function SectionLinks({ locale, place }: SectionLinksProps) {
  const texts = messages[locale].account;
  const current = useSection();
  const styles = PLACES[place];
  return sections.map(({ name, path, icon }) => (
    <Link
      key={name}
      aria-current={name === current ? "page" : undefined}
      className={`flex items-center rounded-control text-muted outline-none focus-visible:ring-3 focus-visible:ring-foreground/30 focus-visible:ring-inset aria-[current]:text-foreground ${styles.link}`}
      href={localizePath(locale, path)}
      title={place === "sidebar" ? texts[name] : undefined}
    >
      <Icon className={styles.icon} name={icon} />
      <span className={styles.name}>{texts[name]}</span>
    </Link>
  ));
}
