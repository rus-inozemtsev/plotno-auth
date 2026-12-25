/**
 * @see https://tailwindcss.com/docs/animation#supporting-reduced-motion
 * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role
 */
import type { ComponentProps } from "react";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";

/** Properties of the button. */
interface BusyButtonProps extends Omit<
  ComponentProps<typeof Button>,
  "aria-disabled" | "children"
> {
  isBusy: boolean;
  label: string;
  /** Text for screen readers while the action is in progress. */
  busyLabel: string;
}

/** Button of an action that takes time. It shows an icon instead of the label and keeps its size. */
export function BusyButton({
  isBusy,
  label,
  busyLabel,
  ...button
}: BusyButtonProps) {
  return (
    <div className="flex">
      <Button aria-disabled={isBusy} {...button}>
        <span className="relative">
          <span className={isBusy ? "opacity-0" : ""}>{label}</span>
          {isBusy && (
            <Icon
              className="absolute inset-0 m-auto size-4 animate-spin motion-reduce:animate-none"
              name="busy"
            />
          )}
        </span>
      </Button>
      <span className="sr-only" role="status">
        {isBusy && busyLabel}
      </span>
    </div>
  );
}
