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

/**
 * Describes the Mac application of a service on plotno.by.
 *
 * - derives the client identifier and the resource from the name of the service
 * - sets the loopback address as the return address
 */
function desktopApp(name: string): OAuthApp {
  const service = name.toLowerCase();
  return {
    clientId: `${service}-desktop`,
    name,
    redirectUris: ["http://127.0.0.1/callback"],
    resource: `https://${service}.plotno.by`,
  };
}

/** Native applications that are allowed to use the sign-in. */
export const oauthApps: OAuthApp[] = [
  desktopApp("Vada"),
  desktopApp("Skarb"),
  desktopApp("Znichka"),
  desktopApp("Kolas"),
  desktopApp("Dreva"),
  desktopApp("Sontsa"),
];

/** Services that accept access tokens. */
export const oauthResources = oauthApps.map((app) => app.resource);
