/**
 * @see https://elysiajs.com/integrations/better-auth
 * @see https://elysiajs.com/patterns/mount
 * @see https://orm.drizzle.team/docs/migrations
 */
import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/bun-sql/migrator";
import { Elysia } from "elysia";
import { auth } from "./auth";
import { db } from "./db/client";
import { env } from "./env";

await migrate(db, { migrationsFolder: "drizzle" });

const app = new Elysia()
  .get("/health", async () => {
    await db.execute(sql`select 1`);
    return { status: "ok" };
  })
  .mount(auth.handler)
  .listen(env.port);

console.log(`Auth API is listening on port ${app.server?.port}`);
