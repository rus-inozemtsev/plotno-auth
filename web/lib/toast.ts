/**
 * @see https://react.dev/reference/react/useSyncExternalStore
 */
import { useSyncExternalStore } from "react";
import type { AuthError } from "@/lib/error-text";

/** Message about the outcome of a form. */
export type Toast =
  | { kind: "saved" | "passwordChanged" | "offline" }
  | { kind: "failed"; error: AuthError };

/** Message that is shown now. */
let current: Toast | undefined;

/** Callbacks that run after the message changes. */
const listeners = new Set<() => void>();

/** Replaces the message and tells the listeners about it. */
function setToast(toast: Toast | undefined): void {
  current = toast;
  for (const listener of listeners) {
    listener();
  }
}

/** Calls the listener after every change and returns a function that stops it. */
function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Shows a message instead of the previous one. */
export function showToast(toast: Toast): void {
  setToast(toast);
}

/** Hides a message if it is still shown. */
export function hideToast(toast: Toast): void {
  if (current === toast) {
    setToast(undefined);
  }
}

/** Hides the outcome of the previous submission. The message about the connection stays. */
export function hideOutcome(): void {
  if (current && current.kind !== "offline") {
    setToast(undefined);
  }
}

/** Returns the shown message and renders the component again when it changes. */
export function useToast(): Toast | undefined {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => undefined,
  );
}
