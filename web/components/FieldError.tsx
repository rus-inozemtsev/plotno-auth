/**
 * @see https://www.w3.org/WAI/tutorials/forms/notifications/
 * @see https://lucide.dev/icons/circle-alert
 */

/** Text about an error under a field, with an icon. */
export function FieldError({ id, text }: { id?: string; text: string }) {
  return (
    <p className="ui-error flex items-start gap-2" id={id} role="alert">
      <svg
        aria-hidden="true"
        className="mt-1 size-5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
      {text}
    </p>
  );
}
