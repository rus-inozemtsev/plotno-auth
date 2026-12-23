/**
 * @see https://better-auth.com/docs/concepts/client#error-codes
 */

/** Messages for the error codes of the auth API. */
const messages: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "Неверная почта или пароль.",
  EMAIL_NOT_VERIFIED:
    "Почта не подтверждена. Мы отправили новое письмо со ссылкой.",
  INVALID_EMAIL: "Проверьте адрес почты.",
  PASSWORD_TOO_SHORT: "Пароль слишком короткий.",
  PASSWORD_TOO_LONG: "Пароль слишком длинный.",
  INVALID_TOKEN: "Ссылка устарела. Запросите новую.",
  INVALID_CALLBACK_URL: "Переход на этот сайт после входа не разрешён.",
};

/** Error returned by the auth client. */
interface AuthError {
  code?: string;
  status: number;
}

/**
 * Returns the text of an auth error for the user.
 *
 * - handles the rate limit status
 * - looks up the message by the error code
 * - falls back to a general message
 */
export function errorText(error: AuthError): string {
  if (error.status === 429) {
    return "Слишком много попыток. Подождите немного и попробуйте снова.";
  }
  return (
    messages[error.code ?? ""] ?? "Что-то пошло не так. Попробуйте ещё раз."
  );
}
