/**
 * @see https://better-auth.com/docs/authentication/email-password
 * @see https://better-auth.com/docs/adapters/drizzle
 * @see https://better-auth.com/docs/concepts/cookies#cross-subdomain-cookies
 * @see https://better-auth.com/docs/concepts/rate-limit#connecting-ip-address
 * @see https://better-auth.com/docs/plugins/oauth-provider
 * @see https://better-auth.com/docs/plugins/jwt#oauth-provider-mode
 */
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { oauthProvider } from "@better-auth/oauth-provider";
import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { db } from "./db/client";
import * as schema from "./db/schema/auth";
import { sendEmail } from "./email";
import { env } from "./env";
import { oauthResources } from "./oauth/apps";

/** Better Auth instance: users, sessions, email with password sign-in and OAuth for applications. */
export const auth = betterAuth({
  appName: "Plotno",
  baseURL: env.publicUrl,
  secret: env.secret,
  trustedOrigins: env.trustedOrigins,
  database: drizzleAdapter(db, { provider: "pg", schema, transaction: true }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      void sendEmail({
        to: user.email,
        subject: "Сброс пароля",
        text: `Чтобы задать новый пароль, откройте ссылку:\n${url}\n\nЕсли вы не просили сбросить пароль, не отвечайте на это письмо.`,
      });
    },
    onExistingUserSignUp: async ({ user }) => {
      void sendEmail({
        to: user.email,
        subject: "Попытка регистрации",
        text: "Кто-то пытался зарегистрироваться с вашей почтой. Если это были вы, войдите в существующий аккаунт. Если нет, ничего делать не нужно.",
      });
    },
  },
  emailVerification: {
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      void sendEmail({
        to: user.email,
        subject: "Подтвердите почту",
        text: `Чтобы подтвердить почту и войти, откройте ссылку:\n${url}\n\nЕсли вы не регистрировались, не отвечайте на это письмо.`,
      });
    },
  },
  disabledPaths: ["/token"],
  plugins: [
    jwt({ disableSettingJwtHeader: true }),
    oauthProvider({
      loginPage: "/sign-in",
      consentPage: "/consent",
      signup: { page: "/sign-up" },
      resources: oauthResources,
      clientPrivileges: () => false,
      resourcePrivileges: () => false,
    }),
  ],
  advanced: {
    ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
    crossSubDomainCookies: env.cookieDomain
      ? { enabled: true, domain: env.cookieDomain }
      : undefined,
  },
});
