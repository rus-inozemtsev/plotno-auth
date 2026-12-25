/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/requestSubmit
 */
import type { KeyboardEvent } from "react";

/**
 * Submits a form from the keyboard.
 *
 * - reacts to Enter with Command or Control
 * - submits the form like its button
 */
export function submitOnShortcut(event: KeyboardEvent<HTMLFormElement>): void {
  if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    event.currentTarget.requestSubmit();
  }
}
