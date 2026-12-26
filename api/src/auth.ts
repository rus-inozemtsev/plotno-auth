/**
 * @see https://better-auth.com/docs/authentication/email-password
 * @see https://better-auth.com/docs/adapters/drizzle
 * @see https://better-auth.com/docs/concepts/database#extending-core-schema
 * @see https://better-auth.com/docs/concepts/session-management#session-expiration
 * @see https://better-auth.com/docs/concepts/database#database-hooks
 * @see https://better-auth.com/docs/concepts/cookies#cross-subdomain-cookies
 * @see https://better-auth.com/docs/concepts/rate-limit#connecting-ip-address
 * @see https://better-auth.com/docs/plugins/oauth-provider
 * @see https://better-auth.com/docs/plugins/oauth-provider/tokens#custom-claims
 * @see https://better-auth.com/docs/plugins/jwt#oauth-provider-mode
 */
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { oauthProvider } from "@better-auth/oauth-provider";
import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { accountAvatar } from "./avatar/plugin";
import { db } from "./db/client";
import * as schema from "./db/schema/auth";
import { sendEmail } from "./email";
import { emailTextsFor } from "./email-texts";
import { env } from "./env";
import { languageSchema } from "./language";
import { oauthResources } from "./oauth/apps";
import { accountLanguage, languageClaims } from "./oauth/language";
import {
  revokeAppTokens,
  revokeAppTokensOnPasswordChange,
} from "./oauth/revoke";
import { profileRules } from "./profile";
import { signOutEverywhere } from "./sign-out-everywhere";

/** Time from the sign-in on a site to the end of the session, in seconds. */
const SESSION_LIFETIME = 90 * 24 * 60 * 60;

/** Audience of the tokens issued at the previous address, for which the user description is available. */
const previousAudience = env.previousUrl
  ? [new URL("/api/auth/oauth2/userinfo", env.previousUrl).href]
  : [];

/** OAuth provider that signs users in to applications. */
const provider = oauthProvider({
  loginPage: "/sign-in",
  consentPage: "/consent",
  signup: { page: "/sign-up" },
  resources: [...oauthResources, ...previousAudience],
  clientPrivileges: () => false,
  resourcePrivileges: () => false,
  customUserInfoClaims: ({ user, scopes }) =>
    languageClaims(user.language, scopes),
});

/** Better Auth instance: users, sessions, email with password sign-in and OAuth for applications. */
export const auth = betterAuth({
  appName: "Plotno",
  baseURL: env.publicUrl,
  secret: env.secret,
  trustedOrigins: env.trustedOrigins,
  database: drizzleAdapter(db, { provider: "pg", schema, transaction: true }),
  user: {
    additionalFields: {
      language: {
        type: "string",
        required: false,
        validator: { input: languageSchema },
      },
    },
  },
  session: { expiresIn: SESSION_LIFETIME },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }, request) => {
      void sendEmail({
        to: user.email,
        ...emailTextsFor(request).passwordReset(url),
      });
    },
    onPasswordReset: ({ user }) => revokeAppTokens(user.id),
    onExistingUserSignUp: async ({ user }, request) => {
      void sendEmail({
        to: user.email,
        ...emailTextsFor(request).existingUserSignUp,
      });
    },
  },
  emailVerification: {
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }, request) => {
      void sendEmail({
        to: user.email,
        ...emailTextsFor(request).verification(url),
      });
    },
  },
  databaseHooks: {
    account: { update: { before: revokeAppTokensOnPasswordChange } },
  },
  disabledPaths: ["/token"],
  plugins: [
    jwt({
      disableSettingJwtHeader: true,
      jwt: { issuer: env.tokenIssuer },
    }),
    provider,
    accountLanguage(provider.options),
    accountAvatar,
    profileRules,
    signOutEverywhere,
  ],
  advanced: {
    ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
    crossSubDomainCookies: env.cookieDomain
      ? { enabled: true, domain: env.cookieDomain }
      : undefined,
  },
});
