/**
 * @see https://react.dev/reference/react-dom/components/button
 */
import type { ComponentProps } from "react";

/** Button with a filled background. */
export function Button(props: ComponentProps<"button">) {
  return (
    <button
      className="cursor-pointer self-start rounded-lg bg-foreground px-5 py-2.5 font-semibold text-background outline-none hover:bg-foreground/80 focus-visible:ring-3 focus-visible:ring-foreground/30 disabled:cursor-default disabled:opacity-50"
      {...props}
    />
  );
}
