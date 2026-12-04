import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/require-admin";

export default async function Page() {
  const user = await getSessionUser();
  redirect(user ? "/admin/enquiries" : "/admin/login");
}
