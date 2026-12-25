/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/createImageBitmap
 * @see https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/drawImage
 * @see https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob
 */

/** Media types of the files that a user can choose. */
export const PICTURE_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Largest size of a chosen file in bytes. */
const MAX_FILE_SIZE = 10 * 1024 * 1024;

/** Width and height of an avatar in pixels, as the auth API requires. */
const AVATAR_SIZE = 256;

/** Reason why a file cannot become an avatar. */
export type PictureProblem = "size" | "type" | "damaged";

/**
 * Draws the central square of a picture in the size of an avatar.
 *
 * - takes the largest square from the center of the picture
 * - halves it on a new canvas until the next step reaches the target size
 * - returns the last canvas
 */
function drawAvatar(picture: ImageBitmap): HTMLCanvasElement {
  let source: CanvasImageSource = picture;
  let side = Math.min(picture.width, picture.height);
  let left = (picture.width - side) / 2;
  let top = (picture.height - side) / 2;
  let canvas: HTMLCanvasElement;
  do {
    const next = Math.max(AVATAR_SIZE, Math.round(side / 2));
    canvas = document.createElement("canvas");
    canvas.width = next;
    canvas.height = next;
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Canvas is not available");
    }
    context.imageSmoothingQuality = "high";
    context.drawImage(source, left, top, side, side, 0, 0, next, next);
    source = canvas;
    side = next;
    left = 0;
    top = 0;
  } while (side > AVATAR_SIZE);
  return canvas;
}

/**
 * Turns a chosen file into an avatar.
 *
 * - checks the type and the size of the file
 * - decodes the picture and draws its central square
 * - returns the avatar as a PNG file, or the problem of the chosen file
 */
export async function prepareAvatar(
  file: File,
): Promise<Blob | PictureProblem> {
  if (!PICTURE_TYPES.includes(file.type)) {
    return "type";
  }
  if (file.size > MAX_FILE_SIZE) {
    return "size";
  }
  try {
    const picture = await createImageBitmap(file);
    const canvas = drawAvatar(picture);
    picture.close();
    const avatar = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/png"),
    );
    return avatar ?? "damaged";
  } catch {
    return "damaged";
  }
}
