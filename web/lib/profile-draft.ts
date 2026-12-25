import type { Locale } from "@/lib/locales";

/** Avatar that is chosen and not saved yet. */
export interface AvatarDraft {
  /** Picture, or null if the user removes the avatar. */
  data: Blob | null;
  /** Address of the picture in the memory of the page. */
  url: string | null;
}

/** Edits of the profile that are not saved yet. */
interface ProfileDraft {
  name?: string;
  language?: Locale;
  avatar?: AvatarDraft;
}

/** Edits in the memory of the page while the user moves between the sections, with the email of the user. */
let draft: { email: string; edits: ProfileDraft } | undefined;

/** Returns the edits of a user that are not saved yet. */
export function readDraft(email: string): ProfileDraft {
  return draft?.email === email ? draft.edits : {};
}

/** Adds changes to the edits of a user. An undefined value removes an edit. */
export function keepDraft(email: string, changes: ProfileDraft): void {
  draft = { email, edits: { ...readDraft(email), ...changes } };
}
