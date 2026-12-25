/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/ReadableStream#async_iteration
 */

/**
 * Reads the body of a request up to a size limit.
 *
 * - returns null if the declared size exceeds the limit
 * - reads the body in chunks and returns null if they exceed the limit
 * - returns the joined chunks
 */
export async function readBody(
  request: Request,
  maxBytes: number,
): Promise<Uint8Array | null> {
  if (Number(request.headers.get("content-length")) > maxBytes) {
    return null;
  }
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > maxBytes) {
      return null;
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
