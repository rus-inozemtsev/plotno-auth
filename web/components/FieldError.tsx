/**
 * @see https://www.w3.org/WAI/tutorials/forms/notifications/
 */
import { Icon } from "@/components/Icon";

/** Text about an error under a field, with an icon. */
export function FieldError({ id, text }: { id?: string; text: string }) {
  return (
    <p className="ui-error flex items-start gap-2" id={id} role="alert">
      <Icon className="h-lh w-5" name="error" />
      {text}
    </p>
  );
}
