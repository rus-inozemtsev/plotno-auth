/**
 * @see https://elysiajs.com/essential/route#path-parameters
 * @see https://zod.dev/api#uuids
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cross-Origin-Resource-Policy
 */
import { Elysia } from "elysia";
import { z } from "zod";
import { AVATAR_TYPE } from "./image";
import { AVATAR_PATH, findAvatar } from "./store";

/** Identifier of an avatar in its address. */
const avatarId = z.uuid();

/** Serves the avatars by their public addresses. */
export const avatarRoute = new Elysia().get(
  `${AVATAR_PATH}/:id`,
  async ({ params }) => {
    const id = avatarId.safeParse(params.id).data;
    const data = id && (await findAvatar(id));
    if (!data) {
      return new Response(null, {
        status: 404,
        headers: { "cache-control": "no-store" },
      });
    }
    return new Response(data, {
      headers: {
        "cache-control": "private, max-age=31536000, immutable",
        "content-type": AVATAR_TYPE,
        "cross-origin-resource-policy": "cross-origin",
        "x-content-type-options": "nosniff",
      },
    });
  },
);
