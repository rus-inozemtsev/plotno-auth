/**
 * @see https://better-auth.com/docs/authentication/email-password
 * @see https://better-auth.com/docs/adapters/drizzle
 * @see https://better-auth.com/docs/concepts/cookies#cross-subdomain-cookies
 * @see https://better-auth.com/docs/concepts/rate-limit#connecting-ip-address
 */
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { db } from "./db/client";
import * as schema from "./db/schema/auth";
import { sendEmail } from "./email";
import { env } from "./env";

/** Better Auth instance: users, sessions and email with password sign-in. */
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
  advanced: {
    ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
    crossSubDomainCookies: env.cookieDomain
      ? { enabled: true, domain: env.cookieDomain }
      : undefined,
  },
});
