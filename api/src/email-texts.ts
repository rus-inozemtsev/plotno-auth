/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language
 */

/** Subject and text of an email. */
interface EmailText {
  subject: string;
  text: string;
}

/** Emails of the service in one language. */
interface EmailTexts {
  verification: (url: string) => EmailText;
  passwordReset: (url: string) => EmailText;
  existingUserSignUp: EmailText;
}

/** Emails in the language of requests without a supported language. */
const english: EmailTexts = {
  verification: (url) => ({
    subject: "Confirm your email",
    text: `To confirm your email and sign in, open the link:\n${url}\n\nIf you did not create an account, ignore this email.`,
  }),
  passwordReset: (url) => ({
    subject: "Reset your password",
    text: `To set a new password, open the link:\n${url}\n\nIf you did not ask to reset the password, ignore this email.`,
  }),
  existingUserSignUp: {
    subject: "Sign-up attempt",
    text: "Someone tried to create an account with your email. If it was you, sign in to your existing account. If not, you do not need to do anything.",
  },
};

/** Emails in each language. */
const emailTexts = new Map<string, EmailTexts>([
  ["en", english],
  [
    "be",
    {
      verification: (url) => ({
        subject: "Пацвердзіце пошту",
        text: `Каб пацвердзіць пошту і ўвайсці, адкрыйце спасылку:\n${url}\n\nКалі вы не рэгістраваліся, не адказвайце на гэты ліст.`,
      }),
      passwordReset: (url) => ({
        subject: "Скіданне пароля",
        text: `Каб задаць новы пароль, адкрыйце спасылку:\n${url}\n\nКалі вы не прасілі скінуць пароль, не адказвайце на гэты ліст.`,
      }),
      existingUserSignUp: {
        subject: "Спроба рэгістрацыі",
        text: "Нехта спрабаваў зарэгістравацца з вашай поштай. Калі гэта былі вы, увайдзіце ў існы акаўнт. Калі не, нічога рабіць не трэба.",
      },
    },
  ],
  [
    "ru",
    {
      verification: (url) => ({
        subject: "Подтвердите почту",
        text: `Чтобы подтвердить почту и войти, откройте ссылку:\n${url}\n\nЕсли вы не регистрировались, не отвечайте на это письмо.`,
      }),
      passwordReset: (url) => ({
        subject: "Сброс пароля",
        text: `Чтобы задать новый пароль, откройте ссылку:\n${url}\n\nЕсли вы не просили сбросить пароль, не отвечайте на это письмо.`,
      }),
      existingUserSignUp: {
        subject: "Попытка регистрации",
        text: "Кто-то пытался зарегистрироваться с вашей почтой. Если это были вы, войдите в существующий аккаунт. Если нет, ничего делать не нужно.",
      },
    },
  ],
]);

/**
 * Selects the emails in the language of a request.
 *
 * - takes the first language of the Accept-Language header without the region
 * - returns the English emails if there is no request or the language is not supported
 */
export function emailTextsFor(request?: Request): EmailTexts {
  const header = request?.headers.get("accept-language") ?? "";
  const language = header.split(/[,;-]/u, 1)[0]?.trim().toLowerCase() ?? "";
  return emailTexts.get(language) ?? english;
}
