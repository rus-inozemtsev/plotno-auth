/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using
 */
"use client";

import { ACCOUNT_MENU } from "@/lib/element-ids";
import { endSession, signOut } from "@/lib/end-session";
import { type Locale, localizePath } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { STUDIO_URL } from "@/lib/studio";

/** Menu with the email of the user, the docs and the sign-out. */
export function AccountMenu({
  locale,
  email,
}: {
  locale: Locale;
  email: string;
}) {
  const { profile, sections } = messages[locale];
  return (
    <div
      className="ui-menu fixed inset-auto m-0 w-56 max-md:top-14 max-md:right-3 md:bottom-15 md:left-2"
      id={ACCOUNT_MENU}
      popover="auto"
    >
      <p className="truncate px-3 pt-1 pb-2 text-xs text-muted">{email}</p>
      <a
        className="ui-menu-item"
        href={`${STUDIO_URL}${localizePath(locale, "/docs")}`}
      >
        {sections.docs}
      </a>
      <div className="my-1.5 border-t border-line" />
      <button
        className="ui-menu-item"
        popoverTarget={ACCOUNT_MENU}
        popoverTargetAction="hide"
        type="button"
        onClick={() => void endSession(signOut, locale)}
      >
        {profile.signOut}
      </button>
    </div>
  );
}
