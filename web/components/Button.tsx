/**
 * @see https://react.dev/reference/react-dom/components/button
 */
import type { ComponentProps } from "react";

/** Styles of the kinds of buttons. */
const kinds = {
  primary: "ui-button-primary",
  secondary: "ui-button-secondary",
  quiet: "ui-button-quiet",
  danger: "ui-button-danger",
};

/** Button of a page. */
export function Button({
  kind = "primary",
  isLarge = true,
  ...props
}: Omit<ComponentProps<"button">, "className"> & {
  kind?: keyof typeof kinds;
  /** Whether the button has the size of the fields of a page. */
  isLarge?: boolean;
}) {
  return (
    <button
      className={`ui-button ${isLarge ? "ui-page-size" : ""} ${kinds[kind]}`}
      type="button"
      {...props}
    />
  );
}
