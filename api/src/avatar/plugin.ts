/**
 * @see https://better-auth.com/docs/concepts/plugins#endpoints
 * @see https://better-auth.com/docs/concepts/plugins#rate-limit
 */
import type { BetterAuthPlugin } from "better-auth";
import {
  APIError,
  createAuthEndpoint,
  createAuthMiddleware,
  sessionMiddleware,
} from "better-auth/api";
import { env } from "../env";
import { encodeAvatar } from "./image";
import { readBody } from "./read-body";
import { removeAvatar, saveAvatar } from "./store";

/** Path of the endpoints relative to the auth API. */
const PATH = "/avatar";

/** Largest accepted body in bytes. */
const MAX_BYTES = 512 * 1024;

/** Number of changes that a client can make within the window in seconds. */
const RATE_LIMIT = { window: 600, max: 10 };

/** Origins of the account page. */
const ownOrigins = [env.publicUrl, env.previousUrl]
  .filter((url) => url !== undefined)
  .map((url) => new URL(url).origin);

/**
 * Rejects requests that were not sent by the pages of this service.
 *
 * - compares the origin of the request with the addresses of the service
 */
const ownPagesOnly = createAuthMiddleware(async (ctx) => {
  if (!ownOrigins.includes(ctx.headers?.get("origin") ?? "")) {
    throw new APIError("FORBIDDEN", {
      code: "INVALID_ORIGIN",
      message: "Invalid origin",
    });
  }
});

/** Adds the endpoints with which the account page sets and removes the avatar. */
export const accountAvatar = {
  id: "account-avatar",
  endpoints: {
    setAvatar: createAuthEndpoint(
      PATH,
      {
        method: "POST",
        disableBody: true,
        requireRequest: true,
        use: [ownPagesOnly, sessionMiddleware],
      },
      async (ctx) => {
        const body = await readBody(ctx.request, MAX_BYTES);
        const data = body && (await encodeAvatar(body));
        if (!data) {
          throw new APIError("BAD_REQUEST", {
            code: "INVALID_AVATAR",
            message: "Invalid avatar",
          });
        }
        const image = await saveAvatar(ctx.context.session.user.id, data);
        return ctx.json({ image });
      },
    ),
    removeAvatar: createAuthEndpoint(
      PATH,
      { method: "DELETE", use: [ownPagesOnly, sessionMiddleware] },
      async (ctx) => {
        await removeAvatar(ctx.context.session.user.id);
        return ctx.json({ image: null });
      },
    ),
  },
  rateLimit: [{ ...RATE_LIMIT, pathMatcher: (path) => path === PATH }],
} satisfies BetterAuthPlugin;
