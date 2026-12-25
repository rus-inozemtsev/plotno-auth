/**
 * @see https://better-auth.com/docs/concepts/plugins#endpoints
 * @see https://better-auth.com/docs/concepts/session-management#revoking-sessions-on-password-change
 */
import { runWithTransaction } from "@better-auth/core/context";
import type { BetterAuthPlugin } from "better-auth";
import { createAuthEndpoint, sessionMiddleware } from "better-auth/api";
import { deleteSessionCookie } from "better-auth/cookies";
import { deleteAppTokens } from "./oauth/revoke";

/**
 * Adds an endpoint with which a user signs out on the sites and in the applications.
 *
 * - deletes the sessions and the tokens of the user in one transaction
 * - removes the session cookie from the browser
 */
export const signOutEverywhere = {
  id: "sign-out-everywhere",
  endpoints: {
    signOutEverywhere: createAuthEndpoint(
      "/sign-out-everywhere",
      { method: "POST", requireHeaders: true, use: [sessionMiddleware] },
      async (ctx) => {
        const { adapter, internalAdapter, session } = ctx.context;
        const userId = session.user.id;
        await runWithTransaction(adapter, async () => {
          await internalAdapter.deleteUserSessions(userId);
          await deleteAppTokens(adapter, userId);
        });
        deleteSessionCookie(ctx);
        return ctx.json({ success: true });
      },
    ),
  },
} satisfies BetterAuthPlugin;
