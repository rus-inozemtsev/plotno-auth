/**
 * @see https://react.dev/reference/react-dom/components/input
 */
import type { ComponentProps } from "react";

/** Text input with a label. */
export function Field({
  label,
  ...input
}: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="block space-y-1.5">
      <span className="block">{label}</span>
      <input required className="ui-field ui-page-size" {...input} />
    </label>
  );
}
