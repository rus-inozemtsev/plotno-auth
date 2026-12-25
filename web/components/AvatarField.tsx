/**
 * @see https://react.dev/reference/react-dom/components/input
 * @see https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static
 */
"use client";

import { use, useId, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { FieldError } from "@/components/FieldError";
import {
  PICTURE_TYPES,
  type PictureProblem,
  prepareAvatar,
} from "@/lib/avatar-picture";
import { initials } from "@/lib/initials";
import { InvalidFieldContext } from "@/lib/invalid-field";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Properties of the avatar. */
interface AvatarFieldProps {
  locale: Locale;
  /** Name from which the initials are taken. */
  name: string;
  /** Address of the shown picture, or null if there is none. */
  picture: string | null;
  disabled: boolean;
  /** Receives the chosen avatar, or null when the user removes it. */
  onChange: (avatar: Blob | null) => void;
  /** Reacts to a file that cannot be used. */
  onProblem: () => void;
}

/**
 * Avatar with the buttons that choose, replace and remove it.
 *
 * - shows the initials if there is no picture or it does not load
 * - prepares the chosen file and passes it to the form
 * - shows the problem of a file that cannot be used
 */
export function AvatarField({
  locale,
  name,
  picture,
  disabled,
  onChange,
  onProblem,
}: AvatarFieldProps) {
  const texts = messages[locale].profile.avatar;
  const labelId = useId();
  const requirementsId = useId();
  const errorId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [problem, setProblem] = useState<PictureProblem>();
  const invalid = use(InvalidFieldContext);
  const error =
    (problem && texts.problems[problem]) ??
    (invalid?.name === "avatar" ? invalid.error : undefined);
  const [failedPicture, setFailedPicture] = useState<string>();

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
      setProblem(result);
      onProblem();
      return;
    }
    setProblem(undefined);
    onChange(result);
  }

  function remove() {
    choice.current += 1;
    setProblem(undefined);
    onChange(null);
  }

  return (
    <div aria-labelledby={labelId} className="flex flex-col gap-3" role="group">
      <div className="flex flex-col gap-1">
        <span id={labelId}>{texts.label}</span>
        <p className="text-base text-muted" id={requirementsId}>
          {texts.requirements}
        </p>
      </div>
      <div className="flex items-center gap-4">
        {picture && picture !== failedPicture ? (
          <img
            alt=""
            className={`size-16 shrink-0 rounded-full object-cover xs:size-20 ${disabled ? "opacity-50" : ""}`}
            ref={(image) => {
              if (image?.complete && image.naturalWidth === 0) {
                setFailedPicture(picture);
              }
            }}
            src={picture}
            onError={() => setFailedPicture(picture)}
          />
        ) : (
          <span
            aria-hidden="true"
            className="ui-avatar ui-avatar-own size-16 text-xl xs:size-20 xs:text-2xl"
          >
            {initials(name)}
          </span>
        )}
        <div className="flex min-w-0 flex-wrap gap-1">
          <Button
            aria-describedby={`${requirementsId} ${error ? errorId : ""}`.trim()}
            disabled={disabled}
            kind="secondary"
            onClick={() => input.current?.click()}
          >
            {picture ? texts.replace : texts.upload}
          </Button>
          {picture && (
            <Button disabled={disabled} kind="quiet" onClick={remove}>
              {texts.remove}
            </Button>
          )}
        </div>
      </div>
      {error && <FieldError id={errorId} text={error} />}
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
