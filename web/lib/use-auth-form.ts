/**
 * @see https://react-hook-form.com/docs/useform
 * @see https://react-hook-form.com/docs/useform/seterror
 * @see https://react-hook-form.com/docs/useform/handlesubmit
 */
import {
  type DefaultValues,
  type Path,
  useForm,
  type UseFormReturn,
} from "react-hook-form";
import type { Static, TObject } from "typebox";
import { type AuthError, invalidFieldName } from "@/lib/error-text";
import { schemaResolver } from "@/lib/forms/schema-resolver";
import { hideOutcome, showToast } from "@/lib/toast";

/** Error for the failures that have no code of their own. */
const UNKNOWN_ERROR: AuthError = { status: 0 };

/** Settings of a form. */
interface AuthFormOptions<Schema extends TObject> {
  schema: Schema;
  defaultValues?: DefaultValues<Static<Schema>>;
  /** Whether the fields are cleared after a successful submission. */
  shouldClear?: boolean;
  /** Sends the values and returns the error of the auth API, if there is one. */
  onSubmit: (values: Static<Schema>) => Promise<AuthError | undefined>;
  /** Shows an error that does not refer to a field. */
  onError: (error: AuthError) => void;
}

/** Form with the function that submits it. */
export interface AuthFormState<Schema extends TObject> {
  form: UseFormReturn<Static<Schema>, unknown, Static<Schema>>;
  submit: () => void;
}

/**
 * Creates a form that is checked by a schema and sent to the auth API.
 *
 * - ignores a submission while the previous one is in progress
 * - checks the fields and moves the focus to the first one that is not valid
 * - sends the values and shows an error of the auth API at its field
 * - passes other errors to the form
 * - shows a message if there is no connection
 */
export function useAuthForm<Schema extends TObject>({
  schema,
  defaultValues,
  shouldClear = false,
  onSubmit,
  onError,
}: AuthFormOptions<Schema>): AuthFormState<Schema> {
  type Values = Static<Schema>;
  const form = useForm<Values, unknown, Values>({
    resolver: schemaResolver(schema) as never,
    defaultValues,
  });
  const { isSubmitting } = form.formState;

  function reject(error: AuthError) {
    const name = invalidFieldName(error, Object.keys(schema.properties));
    if (name && error.code) {
      form.setError(
        name as Path<Values>,
        { type: error.code },
        { shouldFocus: true },
      );
    } else {
      onError(error);
    }
  }

  async function send(values: Values): Promise<boolean> {
    try {
      const error = await onSubmit(values);
      if (error) {
        reject(error);
      }
      return !error;
    } catch (cause) {
      if (cause instanceof TypeError) {
        showToast({ kind: "offline" });
      } else {
        console.error("Failed to send the form:", cause);
        onError(UNKNOWN_ERROR);
      }
      return false;
    }
  }

  async function submit() {
    let isAccepted = false;
    await form.handleSubmit(async (values) => {
      isAccepted = await send(values);
    })();
    if (isAccepted && shouldClear) {
      form.reset();
    }
  }

  return {
    form,
    submit: () => {
      if (!isSubmitting) {
        hideOutcome();
        void submit();
      }
    },
  };
}
