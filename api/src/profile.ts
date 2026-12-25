/**
 * @see https://better-auth.com/docs/concepts/plugins#hooks
 */
import type { BetterAuthPlugin } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";

/** Largest number of characters in a name. */
const MAX_NAME_LENGTH = 100;

/** Matches a name with control characters. */
const CONTROL_CHARACTERS = /\p{Cc}/u;

/** Endpoints that write the fields of the profile. */
const PROFILE_PATHS = ["/update-user", "/sign-up/email"];

/**
 * Checks the fields of the profile that a client sent.
 *
 * - rejects the address of a picture
 * - removes the spaces around the name
 * - rejects a name that is empty, too long or has control characters
 */
const checkProfile = createAuthMiddleware(async (ctx) => {
  const body = ctx.body;
  if (typeof body !== "object" || body === null) {
    return;
  }
  if ("image" in body) {
    throw new APIError("BAD_REQUEST", {
      code: "FIELD_NOT_ALLOWED",
      message: "image is not allowed to be set",
    });
  }
  if (!("name" in body)) {
    return;
  }
  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!name || name.length > MAX_NAME_LENGTH || CONTROL_CHARACTERS.test(name)) {
    throw new APIError("BAD_REQUEST", {
      code: "INVALID_NAME",
      message: "Invalid name",
    });
  }
  return { context: { body: { ...body, name } } };
});

/**
 * Ends the other sessions of the user when the password changes.
 *
 * - turns on the option of Better Auth in every request
 */
const endOtherSessions = createAuthMiddleware(async (ctx) => ({
  context: { body: { ...ctx.body, revokeOtherSessions: true } },
}));

/** Applies the rules of the account to the endpoints of Better Auth. */
export const profileRules = {
  id: "profile-rules",
  hooks: {
    before: [
      {
        matcher: ({ path }) => PROFILE_PATHS.includes(path ?? ""),
        handler: checkProfile,
      },
      {
        matcher: ({ path }) => path === "/change-password",
        handler: endOtherSessions,
      },
    ],
  },
} satisfies BetterAuthPlugin;
