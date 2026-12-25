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
  ...props
}: Omit<ComponentProps<"button">, "className"> & {
  kind?: keyof typeof kinds;
}) {
  return (
    <button
      className={`ui-button ui-page-size ${kinds[kind]}`}
      type="button"
      {...props}
    />
  );
}
