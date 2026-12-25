/**
 * @see https://react.dev/reference/react/useTransition
 * @see https://nextjs.org/docs/app/api-reference/functions/use-router
 */
"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { AvatarField } from "@/components/AvatarField";
import { Button } from "@/components/Button";
import { Field } from "@/components/Field";
import { FieldError } from "@/components/FieldError";
import { LanguageField } from "@/components/LanguageField";
import { type FormError, formError } from "@/lib/error-text";
import { InvalidFieldContext } from "@/lib/invalid-field";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { saveAvatar, saveProfile } from "@/lib/save-profile";
import { submitOnShortcut } from "@/lib/submit-shortcut";
import type { SessionUser } from "@/lib/session";

/** Largest number of characters in a name. */
const MAX_NAME_LENGTH = 100;

/** Avatar that is not saved yet. */
interface NewAvatar {
  /** Picture, or null if the user removes the avatar. */
  data: Blob | null;
  /** Address of the picture in the memory of the page. */
  url: string | null;
}

/** Outcome of the last submission. */
interface Outcome extends FormError {
  saved?: boolean;
}

/** Form with the avatar, the name and the language of the user. */
export function ProfileForm({
  locale,
  user,
}: {
  locale: Locale;
  user: SessionUser;
}) {
  const { fields, profile } = messages[locale];
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [language, setLanguage] = useState(user.language);
  const [image, setImage] = useState(user.image);
  const [avatar, setAvatar] = useState<NewAvatar>();
  const [outcome, setOutcome] = useState<Outcome>();
  /** Number of the latest edit of the form. */
  const edit = useRef(0);
  const [pending, startTransition] = useTransition();

  function markEdited() {
    edit.current += 1;
    setOutcome(undefined);
  }

  function chooseAvatar(data: Blob | null) {
    markEdited();
    if (avatar?.url) {
      URL.revokeObjectURL(avatar.url);
    }
    setAvatar({ data, url: data && URL.createObjectURL(data) });
  }

  async function save(): Promise<Outcome> {
    const savedEdit = edit.current;
    const trimmedName = name.trim();
    if (!trimmedName) {
      return formError({ code: "INVALID_NAME", status: 400 }, locale);
    }
    if (avatar) {
      const result = await saveAvatar(avatar.data);
      if (result.error) {
        return formError(result.error, locale);
      }
      setImage(result.image ?? null);
      if (avatar.url) {
        URL.revokeObjectURL(avatar.url);
      }
      setAvatar((current) => (current === avatar ? undefined : current));
    }
    const error = await saveProfile(trimmedName, language);
    if (error) {
      return formError(error, locale);
    }
    router.refresh();
    return { saved: edit.current === savedEdit };
  }

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      method="post"
      onKeyDown={submitOnShortcut}
      onSubmit={(event) => {
        event.preventDefault();
        if (pending) {
          return;
        }
        startTransition(async () => {
          const next = await save();
          startTransition(() => setOutcome(next));
        });
      }}
    >
      <InvalidFieldContext value={outcome?.invalidField}>
        <AvatarField
          disabled={pending}
          locale={locale}
          name={user.name}
          picture={avatar ? avatar.url : image}
          onChange={chooseAvatar}
          onProblem={markEdited}
        />
        <Field
          autoComplete="name"
          label={fields.name}
          maxLength={MAX_NAME_LENGTH}
          name="name"
          value={name}
          onChange={(event) => {
            markEdited();
            setName(event.target.value);
          }}
        />
      </InvalidFieldContext>
      <dl className="flex flex-col gap-1.5">
        <dt>{fields.email}</dt>
        <dd className="break-words text-muted">{user.email}</dd>
      </dl>
      <LanguageField
        label={profile.language}
        value={language}
        onChange={(next) => {
          markEdited();
          setLanguage(next);
        }}
      />
      {outcome?.error && <FieldError text={outcome.error} />}
      <div className="flex items-center gap-3 pt-2">
        <Button aria-disabled={pending} type="submit">
          {pending ? profile.saving : profile.save}
        </Button>
        <span className="text-base text-muted" role="status">
          {outcome?.saved && !pending && profile.saved}
        </span>
      </div>
    </form>
  );
}
