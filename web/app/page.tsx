/**
 * @see https://nextjs.org/docs/app/api-reference/functions/redirect
 */
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/AuthCard";
import { Profile } from "@/components/Profile";
import { getSessionUser } from "@/lib/session";

/** Profile page. Visitors without a session are sent to the sign-in page. */
export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/sign-in");
  }
  return (
    <AuthCard title="Аккаунт">
      <Profile user={user} />
    </AuthCard>
  );
}
