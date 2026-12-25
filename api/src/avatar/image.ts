/**
 * @see https://bun.com/docs/runtime/image
 */

/** Width and height of an avatar in pixels. */
const AVATAR_SIZE = 256;

/** Quality of the stored picture. */
const AVATAR_QUALITY = 85;

/** Formats that a client may send. */
const INPUT_FORMATS: Bun.Image.Format[] = ["png", "jpeg", "webp"];

/** Media type of the stored picture. */
export const AVATAR_TYPE = "image/webp";

/**
 * Converts an uploaded picture to the format in which avatars are stored.
 *
 * - reads the format and the size from the header
 * - decodes the picture and encodes it again without its metadata
 * - returns null if the format, the size or the content is not valid
 */
export async function encodeAvatar(
  input: Uint8Array,
): Promise<Uint8Array<ArrayBuffer> | null> {
  try {
    const image = new Bun.Image(input, { maxPixels: AVATAR_SIZE ** 2 });
    const { format, width, height } = await image.metadata();
    if (
      !INPUT_FORMATS.includes(format) ||
      width !== AVATAR_SIZE ||
      height !== AVATAR_SIZE
    ) {
      return null;
    }
    return new Uint8Array(
      await image.webp({ quality: AVATAR_QUALITY }).bytes(),
    );
  } catch {
    return null;
  }
}
