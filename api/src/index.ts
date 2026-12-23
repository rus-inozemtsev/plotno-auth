/**
 * @see https://orm.drizzle.team/docs/migrations
 * @see https://bun.sh/docs/bundler/executables
 */
import { migrate } from "drizzle-orm/bun-sql/migrator";
import { db } from "./db/client";

await migrate(db, { migrationsFolder: "drizzle" });

// Better Auth reads its tables when the module is loaded.
await import("./app");
