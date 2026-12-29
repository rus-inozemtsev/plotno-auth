/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal
 */
"use client";

import { useRef, useState } from "react";
import { BusyButton } from "@/components/BusyButton";
import { Button } from "@/components/Button";
import { endSession, signOutEverywhere } from "@/lib/end-session";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/**
 * Button that ends all sessions of the user after a question.
 *
 * - opens the dialog with the question
 * - ends the sessions and opens the sign-in page
 * - closes the dialog if the request failed, so that the message is visible
 */
export function SignOutEverywhere({ locale }: { locale: Locale }) {
  const { signOutEverywhere: texts, wait } = messages[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const [isBusy, setBusy] = useState(false);

  async function confirm() {
    if (isBusy) {
      return;
    }
    setBusy(true);
    if (!(await endSession(signOutEverywhere, locale))) {
      setBusy(false);
      dialog.current?.close();
    }
  }

  return (
    <div className="flex">
      <Button
        isLarge={false}
        kind="secondary"
        onClick={() => dialog.current?.showModal()}
      >
        {texts.action}
      </Button>
      <dialog
        ref={dialog}
        aria-label={texts.question}
        className="ui-dialog"
        onCancel={(event) => {
          if (isBusy) {
            event.preventDefault();
          }
        }}
      >
        <h2 className="ui-dialog-title">{texts.question}</h2>
        <p className="text-muted">{texts.consequence}</p>
        <div className="ui-dialog-buttons">
          <Button
            aria-disabled={isBusy}
            isLarge={false}
            kind="secondary"
            onClick={() => {
              if (!isBusy) {
                dialog.current?.close();
              }
            }}
          >
            {texts.cancel}
          </Button>
          <BusyButton
            busyLabel={wait}
            isBusy={isBusy}
            isLarge={false}
            kind="danger"
            label={texts.confirm}
            onClick={() => void confirm()}
          />
        </div>
      </dialog>
    </div>
  );
}
