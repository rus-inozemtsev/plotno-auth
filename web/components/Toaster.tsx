/**
 * @see https://react.dev/reference/react/useEffect
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/online_event
 * @see https://better-auth.com/docs/reference/faq
 */
"use client";

import { useEffect } from "react";
import { Icon } from "@/components/Icon";
import { errorText } from "@/lib/error-text";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { hideToast, type Toast, useToast } from "@/lib/toast";

/** Time for which a message about success is shown, in milliseconds. */
const DURATION = 4000;

/** Time between the checks of the connection, in milliseconds. */
const CHECK_INTERVAL = 3000;

/** Tells whether the server answers. */
async function isConnected(): Promise<boolean> {
  try {
    await fetch("/api/auth/ok", { cache: "no-store" });
    return true;
  } catch {
    return false;
  }
}

/**
 * Hides a message about the connection when the server answers again.
 *
 * - checks the connection at an interval and when the browser reports it
 * - returns a function that stops the checks
 */
function watchConnection(toast: Toast): () => void {
  const controller = new AbortController();
  const check = async () => {
    if ((await isConnected()) && !controller.signal.aborted) {
      hideToast(toast);
    }
  };
  const timer = setInterval(check, CHECK_INTERVAL);
  window.addEventListener("online", check, { signal: controller.signal });
  return () => {
    clearInterval(timer);
    controller.abort();
  };
}

/**
 * Hides a message when it is not needed any more.
 *
 * - hides a message about the connection when the server answers
 * - keeps a message about an error
 * - hides other messages after a period
 */
function scheduleHiding(toast: Toast | undefined): (() => void) | undefined {
  if (!toast || toast.kind === "failed") {
    return;
  }
  if (toast.kind === "offline") {
    return watchConnection(toast);
  }
  const timer = setTimeout(() => hideToast(toast), DURATION);
  return () => clearTimeout(timer);
}

/** Properties of the message. */
interface ToasterProps {
  locale: Locale;
  /** Whether the message belongs to the window or to the parent element. */
  position: "absolute" | "fixed";
}

/** Message about the outcome of a form in the lower corner. */
export function Toaster({ locale, position }: ToasterProps) {
  const toast = useToast();
  useEffect(() => scheduleHiding(toast), [toast]);
  const isError = toast?.kind === "offline" || toast?.kind === "failed";
  return (
    <div
      aria-live="polite"
      className={`pointer-events-none inset-x-4 bottom-4 z-10 flex justify-end ${position}`}
    >
      {toast && (
        <div className="ui-notice pointer-events-auto w-89 max-w-full p-4 max-md:w-full">
          <Icon
            className={`size-4 ${isError ? "text-danger" : ""}`}
            name={isError ? "error" : "success"}
          />
          {toast.kind === "failed"
            ? errorText(toast.error, locale)
            : messages[locale].toast[toast.kind]}
        </div>
      )}
    </div>
  );
}
