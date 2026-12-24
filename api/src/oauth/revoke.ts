/**
 * @see https://better-auth.com/docs/plugins/oauth-provider/tokens
 * @see https://orm.drizzle.team/docs/delete
 */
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
