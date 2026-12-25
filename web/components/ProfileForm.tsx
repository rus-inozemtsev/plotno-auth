/**
 * @see https://react.dev/reference/react/useState
 * @see https://nextjs.org/docs/app/api-reference/functions/use-router
 * @see https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static
 */
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AvatarField } from "@/components/AvatarField";
import { BusyButton } from "@/components/BusyButton";
import { Field } from "@/components/Field";
import { Form } from "@/components/Form";
import { LanguageField } from "@/components/LanguageField";
import type { PictureProblem } from "@/lib/avatar-picture";
import type { AuthError } from "@/lib/error-text";
import { profileSchema } from "@/lib/form-schemas";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { type AvatarDraft, keepDraft, readDraft } from "@/lib/profile-draft";
import { saveAvatar, saveProfile } from "@/lib/save-profile";
import type { SessionUser } from "@/lib/session";
import { showToast } from "@/lib/toast";
import { useAuthForm } from "@/lib/use-auth-form";

/** Code of the auth API for a picture that it cannot read. */
const INVALID_AVATAR = "INVALID_AVATAR";

/** Releases the memory of a chosen picture. */
function releaseAvatar(avatar: AvatarDraft | undefined): void {
  if (avatar?.url) {
    URL.revokeObjectURL(avatar.url);
  }
}

/**
 * Form with the avatar, the name and the language of the user.
 *
 * - starts with the edits that the user left without saving
 * - saves everything with one button
 * - opens the page in the saved language
 */
export function ProfileForm({
  locale,
  user,
}: {
  locale: Locale;
  user: SessionUser;
}) {
  const { fields, profile } = messages[locale];
  const router = useRouter();
  const [draft] = useState(() => readDraft(user.email));
  const [avatar, setAvatar] = useState(draft.avatar);
  const [savedPicture, setSavedPicture] = useState(user.image);
  const [problem, setProblem] = useState<PictureProblem>();

  function changeAvatar(next: AvatarDraft | undefined) {
    releaseAvatar(avatar);
    setAvatar(next);
    keepDraft(user.email, { avatar: next });
  }

  async function sendAvatar({ data }: AvatarDraft): Promise<AuthError | null> {
    const { error, image } = await saveAvatar(data);
    if (error) {
      return error;
    }
    setSavedPicture(image ?? null);
    changeAvatar(undefined);
    router.refresh();
    return null;
  }

  const state = useAuthForm({
    schema: profileSchema,
    defaultValues: {
      name: draft.name ?? user.name,
      language: draft.language ?? user.language ?? locale,
    },
    onSubmit: async ({ name, language }) => {
      const avatarError = avatar && (await sendAvatar(avatar));
      if (avatarError?.code === INVALID_AVATAR) {
        setProblem("damaged");
        return;
      }
      const error = avatarError ?? (await saveProfile(name.trim(), language));
      if (error) {
        return error;
      }
      setProblem(undefined);
      keepDraft(user.email, { name: undefined, language: undefined });
      showToast({ kind: "saved" });
      router.refresh();
    },
    onError: (error) => showToast({ kind: "failed", error }),
  });

  return (
    <Form className="w-full gap-4" state={state}>
      <AvatarField
        isBusy={state.form.formState.isSubmitting}
        locale={locale}
        name={user.name}
        picture={avatar ? avatar.url : savedPicture}
        problem={problem}
        onChange={(data) => {
          setProblem(undefined);
          changeAvatar({ data, url: data && URL.createObjectURL(data) });
        }}
        onProblem={setProblem}
      />
      <Field
        autoComplete="name"
        label={fields.name}
        locale={locale}
        name="name"
        onInput={(name) => keepDraft(user.email, { name })}
      />
      <LanguageField
        hint={profile.languageHint}
        label={profile.language}
        name="language"
        onChoose={(language) => keepDraft(user.email, { language })}
      />
      <BusyButton
        busyLabel={profile.saving}
        isBusy={state.form.formState.isSubmitting}
        label={profile.save}
        type="submit"
      />
    </Form>
  );
}
