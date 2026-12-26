/**
 * @see https://orm.drizzle.team/docs/transactions
 * @see https://orm.drizzle.team/docs/select#for
 * @see https://orm.drizzle.team/docs/insert#upserts-and-conflicts
 * @see https://orm.drizzle.team/docs/update#update--from
 */
import { and, eq, ne, sql } from "drizzle-orm";
import { db } from "../db/client";
import { user } from "../db/schema/auth";
import { avatar } from "../db/schema/avatar";
import { env } from "../env";

/** Path of the avatars on the public address of the service. */
export const AVATAR_PATH = "/api/auth/avatar";

/** Address of the avatars without the identifier. */
const AVATAR_URL = new URL(`${AVATAR_PATH}/`, env.publicUrl).href;

/** Transaction of the database client. */
type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** Prevents parallel changes of the avatar of a user until the end of a transaction. */
async function lockUser(
  transaction: Transaction,
  userId: string,
): Promise<void> {
  await transaction
    .select({ id: user.id })
    .from(user)
    .where(eq(user.id, userId))
    .for("update");
}

/**
 * Stores the avatar of a user in place of the previous one.
 *
 * - locks the account until the end of the transaction
 * - creates a random identifier
 * - replaces the picture and the address in the account in one transaction
 * - returns the public address of the picture
 */
export async function saveAvatar(
  userId: string,
  data: Uint8Array<ArrayBuffer>,
): Promise<string> {
  const id = crypto.randomUUID();
  const image = `${AVATAR_URL}${id}`;
  await db.transaction(async (transaction) => {
    await lockUser(transaction, userId);
    await transaction
      .insert(avatar)
      .values({ id, userId, data })
      .onConflictDoUpdate({ target: avatar.userId, set: { id, data } });
    await transaction.update(user).set({ image }).where(eq(user.id, userId));
  });
  return image;
}

/**
 * Deletes the avatar of a user.
 *
 * - deletes the picture and clears the address in the account in one transaction
 */
export async function removeAvatar(userId: string): Promise<void> {
  await db.transaction(async (transaction) => {
    await lockUser(transaction, userId);
    await transaction.delete(avatar).where(eq(avatar.userId, userId));
    await transaction
      .update(user)
      .set({ image: null })
      .where(eq(user.id, userId));
  });
}

/**
 * Finds a picture by its identifier.
 *
 * - returns the picture, or null if there is none
 */
export async function findAvatar(
  id: string,
): Promise<Uint8Array<ArrayBuffer> | null> {
  const [found] = await db
    .select({ data: avatar.data })
    .from(avatar)
    .where(eq(avatar.id, id));
  return found?.data ?? null;
}

/**
 * Writes the current public address to the avatars of all users.
 *
 * - locks the users who have an avatar
 * - builds the address of each stored avatar
 * - updates the users whose address differs
 */
export async function updateAvatarAddresses(): Promise<void> {
  const image = sql<string>`${AVATAR_URL}::text || ${avatar.id}`;
  await db.transaction(async (transaction) => {
    await transaction
      .select({ id: user.id })
      .from(user)
      .innerJoin(avatar, eq(avatar.userId, user.id))
      .orderBy(user.id)
      .for("update", { of: user });
    await transaction
      .update(user)
      .set({ image })
      .from(avatar)
      .where(and(eq(avatar.userId, user.id), ne(user.image, image)));
  });
}
