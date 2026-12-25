/**
 * @see https://orm.drizzle.team/docs/custom-types
 * @see https://orm.drizzle.team/docs/indexes-constraints#foreign-key
 */
import { customType, pgTable, text } from "drizzle-orm/pg-core";
import { user } from "./auth";

/** Column with binary data. */
const bytea = customType<{ data: Uint8Array<ArrayBuffer> }>({
  dataType: () => "bytea",
});

/** Pictures of the users. The identifier is a part of the public address. */
export const avatar = pgTable("avatar", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),
  data: bytea("data").notNull(),
});
