/**
 * @see https://elysiajs.com/integrations/better-auth
 * @see https://elysiajs.com/patterns/mount
 * @see https://elysiajs.com/patterns/error-handling
 */
import { sql } from "drizzle-orm";
import { Elysia } from "elysia";
import { auth } from "./auth";
import { avatarRoute } from "./avatar/route";
import { updateAvatarAddresses } from "./avatar/store";
import { db } from "./db/client";
import { env } from "./env";
import { seedOAuthApps } from "./oauth/seed";

await seedOAuthApps();
await updateAvatarAddresses();

const app = new Elysia()
  .onError(({ code, error }) => {
    if (code === "NOT_FOUND") {
      return;
    }
    console.error(error);
    return new Response(null, { status: 500 });
  })
  .get("/health", async () => {
    await db.execute(sql`select 1`);
    return { status: "ok" };
  })
  .use(avatarRoute)
  .mount(auth.handler)
  .listen(env.port);

console.log(`Auth API is listening on port ${app.server?.port}`);
