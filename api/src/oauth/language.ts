/**
 * @see https://better-auth.com/docs/concepts/plugins#endpoints
 * @see https://better-auth.com/docs/plugins/oauth-provider/tokens
 * @see https://datatracker.ietf.org/doc/html/rfc6750#section-3
 * @see https://zod.dev/api#strict-objects
 */
import {
  getOAuthProviderApi,
  type OAuthOptions,
  type Scope,
} from "@better-auth/oauth-provider";
import type { BetterAuthPlugin } from "better-auth";
import { APIError, createAuthEndpoint } from "better-auth/api";
import { z } from "zod";
import { LANGUAGES } from "../language";

/** Scope that an access token needs to read and change the language. */
const LANGUAGE_SCOPE = "profile";

/** Body of a request that changes the language. */
const languageBody = z.strictObject({ language: z.enum(LANGUAGES) });

/** Creates the response to a request without a valid access token. */
function invalidToken(): APIError {
  return new APIError(
    "UNAUTHORIZED",
    { error: "invalid_token", error_description: "invalid access token" },
    { "WWW-Authenticate": 'Bearer error="invalid_token"' },
  );
}

/**
 * Builds the claim with the language of a user for the userinfo response.
 *
 * - returns the language, or null if the user chose none
 * - returns no claims if the token does not have the scope
 */
export function languageClaims(
  language: unknown,
  scopes: string[],
): { language?: string | null } {
  if (!scopes.includes(LANGUAGE_SCOPE)) {
    return {};
  }
  return { language: typeof language === "string" ? language : null };
}

/**
 * Adds an endpoint with which an application changes the language of its user.
 *
 * - takes the access token from the Authorization header
 * - validates the token with the OAuth provider
 * - rejects tokens that are bound to a key or do not have the scopes
 * - writes the language of the user from the token
 */
export function accountLanguage(options: OAuthOptions<Scope[]>) {
  return {
    id: "account-language",
    endpoints: {
      setAccountLanguage: createAuthEndpoint(
        "/oauth2/language",
        { method: "POST", body: languageBody },
        async (ctx) => {
          const token = /^Bearer (\S+)$/iu.exec(
            ctx.headers?.get("authorization") ?? "",
          )?.[1];
          if (!token) {
            throw invalidToken();
          }
          const claims = await getOAuthProviderApi(
            ctx,
            options,
          ).requireActiveAccessToken(token);
          if (!claims.sub || claims.cnf) {
            throw invalidToken();
          }
          const scopes = String(claims.scope ?? "").split(" ");
          if (!scopes.includes("openid") || !scopes.includes(LANGUAGE_SCOPE)) {
            throw new APIError(
              "FORBIDDEN",
              {
                error: "insufficient_scope",
                error_description: "Missing required scope",
              },
              { "WWW-Authenticate": 'Bearer error="insufficient_scope"' },
            );
          }
          const { language } = ctx.body;
          const user = await ctx.context.internalAdapter.updateUser(
            claims.sub,
            { language },
          );
          if (!user) {
            throw invalidToken();
          }
          return ctx.json({ language });
        },
      ),
    },
  } satisfies BetterAuthPlugin;
}
