/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using
 * @see https://nextjs.org/docs/app/guides/preventing-flash-before-hydration
 */
import type { ReactNode } from "react";
import { AccountCircle } from "@/components/AccountCircle";
import { AccountMenu } from "@/components/AccountMenu";
import { Icon } from "@/components/Icon";
import { SectionLinks } from "@/components/SectionLinks";
import { SectionTitle } from "@/components/SectionTitle";
import { SidebarButton } from "@/components/SidebarButton";
import { ThemeWatch } from "@/components/ThemeWatch";
import { Toaster } from "@/components/Toaster";
import { THEME_SCRIPT } from "@/lib/account-theme";
import { ACCOUNT_MENU } from "@/lib/element-ids";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import type { SessionUser } from "@/lib/session";
import { SIDEBAR_SCRIPT } from "@/lib/sidebar-script";

/** Properties of the frame. */
interface ShellProps {
  locale: Locale;
  user: SessionUser;
  children: ReactNode;
}

/**
 * Frame of the account pages.
 *
 * - shows the sections and the user in the side panel
 * - moves the sections to the bottom and the user to the top on a phone
 * - shows the open section and the messages about its forms
 */
export function Shell({ locale, user, children }: ShellProps) {
  const { account, navigation } = messages[locale];
  const circle = <AccountCircle name={user.name} picture={user.image} />;
  return (
    <div data-shell className="flex h-dvh text-sm max-md:flex-col">
      <script
        dangerouslySetInnerHTML={{
          __html: `${THEME_SCRIPT}${SIDEBAR_SCRIPT}`,
        }}
      />
      <ThemeWatch />
      <aside className="flex w-sidebar shrink-0 flex-col gap-1 px-2 pt-2 pb-3 max-md:hidden compact:w-12 compact:items-center">
        <p className="flex h-control shrink-0 items-center px-2 font-medium compact:hidden">
          {account.title}
        </p>
        <nav
          aria-label={navigation}
          className="flex min-h-0 flex-1 flex-col gap-1 compact:pt-0.5"
        >
          <SectionLinks locale={locale} place="sidebar" />
        </nav>
        <button
          className="flex h-touch shrink-0 items-center gap-2.5 rounded-control px-2 text-left outline-none hover:bg-hover focus-visible:ring-3 focus-visible:ring-foreground/30 focus-visible:ring-inset compact:px-0"
          popoverTarget={ACCOUNT_MENU}
          title={user.name}
          type="button"
        >
          {circle}
          <span className="truncate compact:sr-only">{user.name}</span>
          <Icon
            className="ml-auto size-4 text-faint compact:hidden"
            name="switch"
          />
        </button>
      </aside>
      <main className="relative flex min-h-0 min-w-0 flex-1 flex-col md:pr-2 md:pb-2">
        <header className="flex shrink-0 items-center gap-3 border-line max-md:h-bar max-md:border-b max-md:px-4 md:py-2">
          <SidebarButton locale={locale} />
          <div aria-hidden="true" className="h-4 w-px bg-line max-md:hidden" />
          <SectionTitle locale={locale} />
          <button
            aria-label={user.name}
            className="-mr-1.5 ml-auto grid size-touch shrink-0 place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-foreground/30 md:hidden"
            popoverTarget={ACCOUNT_MENU}
            type="button"
          >
            {circle}
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto border-line bg-panel px-4 pt-6 pb-24 md:rounded-panel md:border md:pt-4">
          <div className="ui-settings max-w-xl">{children}</div>
        </div>
        <Toaster locale={locale} position="absolute" />
      </main>
      <nav
        aria-label={navigation}
        className="flex shrink-0 items-center gap-1 border-t border-line px-2 md:hidden"
      >
        <SectionLinks locale={locale} place="bottomBar" />
      </nav>
      <AccountMenu email={user.email} locale={locale} />
    </div>
  );
}
