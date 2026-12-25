/**
 * @see https://github.com/sinclairzx81/typebox
 * @see https://html.spec.whatwg.org/multipage/input.html#valid-e-mail-address
 */
import Type from "typebox";

/** Pattern of an email address that browsers accept. */
const EMAIL =
  "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~\\-]+@[a-zA-Z0-9](?:[a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?)*$";

/** Email of an account. */
const email = Type.String({ minLength: 1, pattern: EMAIL });

/** Name of a user with at least one visible character. */
const name = Type.String({ minLength: 1, maxLength: 100, pattern: "\\S" });

/** Password that the user sets, with the limits of the auth API. */
const createdPassword = Type.String({ minLength: 8, maxLength: 128 });

/** Password that the account already has. */
const existingPassword = Type.String({ minLength: 1 });

/** Fields of the sign-in. */
export const signInSchema = Type.Object({ email, password: existingPassword });

/** Fields of the sign-up. */
export const signUpSchema = Type.Object({
  name,
  email,
  password: createdPassword,
});

/** Fields of the request for a password reset. */
export const forgotPasswordSchema = Type.Object({ email });

/** Fields of the password reset. */
export const resetPasswordSchema = Type.Object({
  newPassword: createdPassword,
});

/** Fields of the password change. */
export const changePasswordSchema = Type.Object({
  currentPassword: existingPassword,
  newPassword: createdPassword,
});

/** Fields of the profile. */
export const profileSchema = Type.Object({
  name,
  language: Type.Union([
    Type.Literal("en"),
    Type.Literal("be"),
    Type.Literal("ru"),
  ]),
});

/** Schema of a form without fields. */
export const emptySchema = Type.Object({});
