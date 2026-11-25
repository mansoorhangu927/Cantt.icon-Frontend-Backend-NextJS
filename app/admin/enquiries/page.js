import { Suspense } from "react";
import EnquiriesScreen from "@/components/admin/EnquiriesScreen";

export const metadata = { title: "Enquiries | Cantt Icon Admin" };

export default function Page() {
  return (
    <Suspense>
      <EnquiriesScreen />
    </Suspense>
  );
}
