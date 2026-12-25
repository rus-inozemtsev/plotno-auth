/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
 * @see https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
 * @see https://react.dev/reference/react/useSyncExternalStore
 */
import { useSyncExternalStore } from "react";
import { SIDEBAR_KEY } from "@/lib/sidebar-script";

/** Callbacks that run after the form of the side panel changes. */
const listeners = new Set<() => void>();

/** Calls the listener after every change and returns a function that stops it. */
function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Tells whether the document shows the narrow side panel. */
function isCompact(): boolean {
  return document.documentElement.dataset.sidebar === "compact";
}

/** Saves the form of the side panel. */
function saveSidebar(isNarrow: boolean): void {
  try {
    if (isNarrow) {
      localStorage.setItem(SIDEBAR_KEY, "true");
    } else {
      localStorage.removeItem(SIDEBAR_KEY);
    }
  } catch (error) {
    console.error("Failed to save the form of the side panel:", error);
  }
}

/**
 * Applies the stored form of the side panel to the document.
 *
 * - reads the record from the local storage
 * - marks the document if the side panel is narrow
 */
export function restoreSidebar(): void {
  try {
    if (localStorage.getItem(SIDEBAR_KEY)) {
      document.documentElement.dataset.sidebar = "compact";
    }
  } catch (error) {
    console.error("Failed to read the form of the side panel:", error);
  }
}

/** Makes the side panel narrow or wide and saves the choice. */
export function toggleSidebar(): void {
  const isNarrow = !isCompact();
  document.documentElement.dataset.sidebar = isNarrow ? "compact" : "wide";
  saveSidebar(isNarrow);
  for (const listener of listeners) {
    listener();
  }
}

/** Tells whether the side panel is narrow and renders the component again when it changes. */
export function useCompactSidebar(): boolean {
  return useSyncExternalStore(subscribe, isCompact, () => false);
}
