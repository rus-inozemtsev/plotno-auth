/**
 * Returns the initials of a name.
 *
 * - takes the first letters of the first two words
 * - converts them to upper case
 */
export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => [...word][0] ?? "")
    .join("")
    .toUpperCase();
}
