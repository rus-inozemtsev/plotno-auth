/**
 * @see https://better-auth.com/docs/authentication/email-password#sign-out
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Location/replace
 */
import { authClient } from "@/lib/auth-client";
import type { AuthError } from "@/lib/error-text";
import { type Locale, localizePath } from "@/lib/locales";
import { hideOutcome, showToast } from "@/lib/toast";

/** Sends a request that ends the session and returns the error of the auth API. */
type EndRequest = () => Promise<{ error: AuthError | null }>;

/** Ends the session of this browser. */
export const signOut: EndRequest = () => authClient.signOut();

/** Ends all sessions of the user on the sites and in the applications. */
export const signOutEverywhere: EndRequest = () =>
  authClient.$fetch("/sign-out-everywhere", { method: "POST" });

/**
 * Ends the session and opens the sign-in page.
 *
 * - sends the request
 * - loads the sign-in page anew, which clears the memory of the page
 * - shows a message if the request failed
 * - returns true if the session is ended
 */
export async function endSession(
  request: EndRequest,
  locale: Locale,
): Promise<boolean> {
  hideOutcome();
  try {
    const { error } = await request();
    if (error) {
      showToast({ kind: "failed", error });
      return false;
    }
  } catch (cause) {
    console.error("Failed to end the session:", cause);
    showToast({ kind: "offline" });
    return false;
  }
  window.location.replace(localizePath(locale, "/sign-in"));
  return true;
}
