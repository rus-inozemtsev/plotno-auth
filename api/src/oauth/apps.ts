/**
 * @see https://better-auth.com/docs/plugins/oauth-provider/clients#redirect-uri-forms
 * @see https://better-auth.com/docs/plugins/oauth-provider/tokens#resources
 */

/** Application that signs its users in through the browser. */
interface OAuthApp {
  /** Public identifier of the application. */
  clientId: string;
  /** Name on the consent page. */
  name: string;
  /** Addresses to which the browser returns after sign-in. The port of a loopback address is ignored. */
  redirectUris: string[];
  /** Service whose API the application calls. It becomes the audience of the access token. */
  resource: string;
}

/** Native applications that are allowed to use the sign-in. */
export const oauthApps: OAuthApp[] = [
  {
    clientId: "vada-desktop",
    name: "Vada",
    redirectUris: ["http://127.0.0.1/callback"],
    resource: "https://vada.plotno.by",
  },
];

/** Services that accept access tokens. */
export const oauthResources = [
  ...new Set(oauthApps.map((app) => app.resource)),
];
