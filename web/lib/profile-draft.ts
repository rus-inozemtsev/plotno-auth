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

/** Edits in the memory of the page while the user moves between the sections. */
let draft: ProfileDraft = {};

/** Returns the edits that are not saved yet. */
export function readDraft(): ProfileDraft {
  return draft;
}

/** Adds changes to the edits. An undefined value removes an edit. */
export function keepDraft(changes: ProfileDraft): void {
  draft = { ...draft, ...changes };
}
