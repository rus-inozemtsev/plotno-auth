/**
 * @see https://better-auth.com/docs/concepts/users-accounts#update-user-information
 * @see https://better-auth.com/docs/concepts/client#fetch-options
 */
import { authClient } from "@/lib/auth-client";
import type { AuthError } from "@/lib/error-text";
import { languageCookie } from "@/lib/language-cookie";
import type { Locale } from "@/lib/locales";

/** Outcome of a request that changes the avatar. */
interface AvatarResult {
  /** Address of the saved avatar, or null if there is none. */
  image?: string | null;
  error?: AuthError;
}

/**
 * Saves the avatar of a user.
 *
 * - sends the new avatar, or removes the current one if there is no new avatar
 * - returns the address of the saved avatar or the error of the auth API
 */
export async function saveAvatar(avatar: Blob | null): Promise<AvatarResult> {
  const { data, error } = await authClient.$fetch<{ image: string | null }>(
    "/avatar",
    avatar ? { method: "POST", body: avatar } : { method: "DELETE" },
  );
  return error ? { error } : { image: data.image };
}

/**
 * Saves the name and the language of a user.
 *
 * - writes them to the account
 * - repeats the language in the cookie that the products read
 * - returns the error of the auth API, or null
 */
export async function saveProfile(
  name: string,
  language: Locale | null,
): Promise<AuthError | null> {
  const fields = language ? { name, language } : { name };
  const { error } = await authClient.updateUser(fields);
  if (error) {
    return error;
  }
  if (language) {
    document.cookie = languageCookie(language, window.location);
  }
  return null;
}
