/**
 * @see https://react.dev/reference/react-dom/components/input
 */
"use client";

import { useId, useRef } from "react";
import { AccountCircle } from "@/components/AccountCircle";
import { Button } from "@/components/Button";
import { FieldError } from "@/components/FieldError";
import {
  PICTURE_TYPES,
  type PictureProblem,
  prepareAvatar,
} from "@/lib/avatar-picture";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Properties of the avatar. */
interface AvatarFieldProps {
  locale: Locale;
  /** Name from which the initials are taken. */
  name: string;
  /** Address of the shown picture, or null if there is none. */
  picture: string | null;
  /** Reason why the last chosen file was not accepted. */
  problem: PictureProblem | undefined;
  isBusy: boolean;
  /** Receives the chosen avatar, or null when the user removes it. */
  onChange: (avatar: Blob | null) => void;
  /** Receives the reason why the chosen file cannot be used. */
  onProblem: (problem: PictureProblem) => void;
}

/**
 * Avatar with the buttons that choose, replace and remove it.
 *
 * - prepares the chosen file and passes it to the form
 * - shows the problem of a file that cannot be used
 * - ignores the buttons while the form is submitted
 */
export function AvatarField({
  locale,
  name,
  picture,
  problem,
  isBusy,
  onChange,
  onProblem,
}: AvatarFieldProps) {
  const texts = messages[locale].profile.avatar;
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  /** Number of the latest choice. */
  const choice = useRef(0);

  async function choose(file: File) {
    choice.current += 1;
    const current = choice.current;
    const result = await prepareAvatar(file);
    if (choice.current !== current) {
      return;
    }
    if (typeof result === "string") {
      onProblem(result);
    } else {
      onChange(result);
    }
  }

  function remove() {
    choice.current += 1;
    onChange(null);
  }

  return (
    <div
      aria-labelledby={`${id}-label`}
      className="flex flex-col gap-1.5"
      role="group"
    >
      <span id={`${id}-label`}>{texts.label}</span>
      <p className="text-muted" id={`${id}-hint`}>
        {texts.requirements}
      </p>
      <div className="flex items-center gap-4">
        <AccountCircle
          className={`size-16 text-xl xs:size-20 xs:text-2xl ${isBusy ? "opacity-50" : ""}`}
          name={name}
          picture={picture}
        />
        <div className="flex min-w-0 flex-wrap gap-1">
          <Button
            aria-describedby={`${id}-hint${problem ? ` ${id}-error` : ""}`}
            aria-disabled={isBusy}
            kind="secondary"
            onClick={() => {
              if (!isBusy) {
                input.current?.click();
              }
            }}
          >
            {picture ? texts.replace : texts.upload}
          </Button>
          {picture && (
            <Button
              aria-disabled={isBusy}
              kind="quiet"
              onClick={() => {
                if (!isBusy) {
                  remove();
                }
              }}
            >
              {texts.remove}
            </Button>
          )}
        </div>
      </div>
      {problem && (
        <FieldError id={`${id}-error`} text={texts.problems[problem]} />
      )}
      <input
        ref={input}
        accept={PICTURE_TYPES.join(",")}
        hidden
        type="file"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) {
            void choose(file);
          }
        }}
      />
    </div>
  );
}
