/**
 * @see https://better-auth.com/docs/plugins/oauth-provider/sign-in-flow#consent-page
 */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthPage } from "@/components/AuthPage";
import { ConsentForm } from "@/components/ConsentForm";
import { getOAuthAppName } from "@/lib/oauth-app";
import { getSessionUser } from "@/lib/session";

export const metadata: Metadata = { title: "Вход в приложение" };

/** Page on which the user allows an application to use the account. */
export default async function ConsentPage({
  searchParams,
}: PageProps<"/consent">) {
  const { client_id: clientId } = await searchParams;
  const user = await getSessionUser();
  if (!user) {
    redirect("/sign-in");
  }
  const name =
    typeof clientId === "string" ? await getOAuthAppName(clientId) : null;
  if (!name) {
    return (
      <AuthPage title="Приложение не найдено">
        <p>Вернитесь в приложение и начните вход заново.</p>
      </AuthPage>
    );
  }
  return (
    <AuthPage title={`Вход в ${name}`}>
      <p>
        Приложение {name} на этом компьютере получит ваше имя и почту{" "}
        {user.email}. Если вы не начинали вход, закройте страницу.
      </p>
      <ConsentForm />
    </AuthPage>
  );
}
