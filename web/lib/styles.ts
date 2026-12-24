/**
 * @see https://tailwindcss.com/docs/hover-focus-and-other-states#before-and-after
 * @see https://tailwindcss.com/docs/hover-focus-and-other-states#pointer-and-any-pointer
 */

/** Styles that enlarge the area of a text link on a touch screen without a change of the layout. */
export const TOUCH_AREA =
  "relative before:absolute before:-inset-x-3.5 before:-inset-y-3 not-pointer-coarse:before:hidden";
