/**
 * @see https://better-auth.com/docs/plugins/oauth-provider/tokens
 * @see https://better-auth.com/docs/concepts/database#database-hooks
 * @see https://orm.drizzle.team/docs/delete
 */
import { getCurrentAdapter } from "@better-auth/core/context";
import type { GenericEndpointContext } from "better-auth";
import { eq } from "drizzle-orm";
import { db } from "../db/client";
import { oauthAccessToken, oauthRefreshToken } from "../db/schema/auth";

/**
 * Signs a user out of all applications.
 *
 * - deletes the access tokens of the user
 * - deletes the refresh tokens of the user
 */
export async function revokeAppTokens(userId: string): Promise<void> {
  await db.transaction(async (transaction) => {
    await transaction
      .delete(oauthAccessToken)
      .where(eq(oauthAccessToken.userId, userId));
    await transaction
      .delete(oauthRefreshToken)
      .where(eq(oauthRefreshToken.userId, userId));
  });
}

/**
 * Deletes the tokens of all applications of a user in the current transaction.
 *
 * - deletes the access tokens of the user
 * - deletes the refresh tokens of the user
 */
export async function deleteAppTokens(
  adapter: Parameters<typeof getCurrentAdapter>[0],
  userId: string,
): Promise<void> {
  const current = await getCurrentAdapter(adapter);
  const where = [{ field: "userId", value: userId }];
  await current.deleteMany({ model: "oauthAccessToken", where });
  await current.deleteMany({ model: "oauthRefreshToken", where });
}

/**
 * Signs a user out of all applications when the user changes the password.
 *
 * - skips other updates of the account
 * - throws an error, which cancels the change, if there is no session
 * - deletes the tokens in the transaction that writes the new password
 */
export async function revokeAppTokensOnPasswordChange(
  _account: unknown,
  ctx: GenericEndpointContext | null,
): Promise<void> {
  if (ctx?.path !== "/change-password") {
    return;
  }
  const userId = ctx.context.session?.user.id;
  if (!userId) {
    throw new Error("The password is changed without a session");
  }
  await deleteAppTokens(ctx.context.adapter, userId);
}
