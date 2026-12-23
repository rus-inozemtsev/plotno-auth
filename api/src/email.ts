/**
 * @see https://resend.com/docs/send-with-nodejs
 */
import { Resend } from "resend";
import { env } from "./env";

/** Client of the Resend API. */
const resend = new Resend(env.resendApiKey);

/** Contents of one email. */
interface Email {
  to: string;
  subject: string;
  text: string;
}

/**
 * Sends a plain text email.
 *
 * - passes the email to Resend
 * - logs the error if Resend rejects the email
 */
export async function sendEmail(email: Email): Promise<void> {
  try {
    const { error } = await resend.emails.send({
      from: env.emailFrom,
      ...email,
    });
    if (error) {
      console.error("Email was not sent:", error.name, error.message);
    }
  } catch (error) {
    console.error("Email was not sent:", error);
  }
}
