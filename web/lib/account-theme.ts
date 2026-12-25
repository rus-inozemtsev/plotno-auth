/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia
 * @see https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
 * @see https://nextjs.org/docs/app/guides/preventing-flash-before-hydration
 */

/** Media query of the dark color scheme of the system. */
export const DARK_SCHEME = "(prefers-color-scheme: dark)";

/** Inline script that applies the colors of the account pages before the first paint. */
export const THEME_SCRIPT = `document.documentElement.dataset.theme = matchMedia("${DARK_SCHEME}").matches ? "app-dark" : "app-light";`;

/**
 * Keeps the colors of the document in line with the system.
 *
 * - applies the colors of the current scheme
 * - applies them again when the scheme changes
 * - returns a function that stops the watch and removes the colors
 */
export function watchTheme(): () => void {
  const root = document.documentElement;
  const scheme = matchMedia(DARK_SCHEME);
  const apply = () => {
    root.dataset.theme = scheme.matches ? "app-dark" : "app-light";
  };
  apply();
  scheme.addEventListener("change", apply);
  return () => {
    scheme.removeEventListener("change", apply);
    delete root.dataset.theme;
  };
}
