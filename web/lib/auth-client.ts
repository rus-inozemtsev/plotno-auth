/**
 * @see https://better-auth.com/docs/concepts/client
 */
import { createAuthClient } from "better-auth/react";

/** Better Auth client of the browser. It calls the API on the origin of the page. */
export const authClient = createAuthClient();
