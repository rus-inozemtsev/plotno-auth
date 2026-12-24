/**
 * @see https://react.dev/reference/react-dom/components/button
 */
import type { ComponentProps } from "react";

/** Button with a filled background. */
export function Button(props: ComponentProps<"button">) {
  return (
    <button
      className="ui-button ui-button-primary ui-page-size"
      type="button"
      {...props}
    />
  );
}
