/**
 * @see https://better-auth.com/docs/concepts/client
 * @see https://better-auth.com/docs/plugins/oauth-provider#add-the-client-plugins
 * @see https://better-fetch.vercel.app/docs/hooks
 */
import { oauthProviderClient } from "@better-auth/oauth-provider/client";
import { createAuthClient } from "better-auth/react";

/** Better Auth client of the browser. It calls the API on the origin of the page and sends the language of the page. */
export const authClient = createAuthClient({
  plugins: [oauthProviderClient()],
  fetchOptions: {
    onRequest: (context) => {
      context.headers.set("accept-language", document.documentElement.lang);
      return context;
    },
  },
});
