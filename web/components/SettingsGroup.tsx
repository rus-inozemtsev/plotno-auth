/**
 * @see https://react.dev/reference/react/useId
 */
import { type ReactNode, useId } from "react";

/** Group of the settings with its heading. */
export function SettingsGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="*:w-full">
      <h2 className="font-semibold" id={id}>
        {title}
      </h2>
      {children}
    </section>
  );
}
