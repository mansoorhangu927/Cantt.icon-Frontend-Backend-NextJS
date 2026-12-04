import { redirect } from "next/navigation";
import LoginScreen from "@/components/admin/LoginScreen";
import { getSessionUser } from "@/lib/require-admin";

export const metadata = { title: "Login | Cantt Icon Admin" };

export default async function Page() {
  const user = await getSessionUser();
  if (user) {
    redirect("/admin/enquiries");
  }
  return <LoginScreen />;
}
