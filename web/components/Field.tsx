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
    <label className="block space-y-1.5 text-sm">
      <span className="block">{label}</span>
      <input
        required
        className="w-full rounded-lg border border-line bg-transparent px-3 py-2.5 text-base outline-none focus-visible:ring-2 focus-visible:ring-foreground"
        {...input}
      />
    </label>
  );
}
