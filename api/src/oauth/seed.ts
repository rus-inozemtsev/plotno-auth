/**
 * @see https://better-auth.com/docs/plugins/oauth-provider/clients#client-types
 * @see https://orm.drizzle.team/docs/insert#upserts-and-conflicts
 */
import { auth } from "../auth";
import { db } from "../db/client";
import { oauthClient, oauthClientResource } from "../db/schema/auth";
import { oauthApps } from "./apps";

/** Scopes that an application may request. */
const scopes = ["openid", "profile", "email", "offline_access"];

/**
 * Writes the applications to the database as public OAuth clients.
 *
 * - waits until Better Auth has written the resources
 * - inserts each application, or updates it if it exists
 * - allows the application to request tokens for its resource
 */
export async function seedOAuthApps(): Promise<void> {
  await auth.$context;
  for (const app of oauthApps) {
    const now = new Date();
    const client = {
      name: app.name,
      redirectUris: app.redirectUris,
      scopes,
      applicationType: "native",
      tokenEndpointAuthMethod: "none",
      grantTypes: ["authorization_code", "refresh_token"],
      responseTypes: ["code"],
      requirePKCE: true,
      skipConsent: false,
      updatedAt: now,
    };
    await db
      .insert(oauthClient)
      .values({
        id: app.clientId,
        clientId: app.clientId,
        createdAt: now,
        ...client,
      })
      .onConflictDoUpdate({ target: oauthClient.clientId, set: client });
    await db
      .insert(oauthClientResource)
      .values({
        id: `${app.clientId}:${app.resource}`,
        clientId: app.clientId,
        resourceId: app.resource,
        createdAt: now,
      })
      .onConflictDoNothing();
  }
}
