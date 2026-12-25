/**
 * @see https://react.dev/reference/react/useLayoutEffect
 * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded
 */
"use client";

import { useLayoutEffect } from "react";
import { Icon } from "@/components/Icon";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import {
  restoreSidebar,
  toggleSidebar,
  useCompactSidebar,
} from "@/lib/sidebar";

/** Button that makes the side panel narrow or wide. */
export function SidebarButton({ locale }: { locale: Locale }) {
  const { compactPanel, widePanel } = messages[locale].account;
  const isCompact = useCompactSidebar();
  useLayoutEffect(restoreSidebar, []);
  const label = isCompact ? widePanel : compactPanel;
  return (
    <button
      aria-expanded={!isCompact}
      aria-label={label}
      className="ui-button ui-button-quiet ui-button-icon max-md:hidden"
      title={label}
      type="button"
      onClick={toggleSidebar}
    >
      <Icon className="size-4" name="panel" />
    </button>
  );
}
