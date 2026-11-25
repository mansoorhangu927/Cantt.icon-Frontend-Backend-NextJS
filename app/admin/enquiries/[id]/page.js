import EnquiryDetail from "@/components/admin/EnquiryDetail";

export const metadata = { title: "Enquiry Details | Cantt Icon Admin" };

export default async function Page({ params }) {
  const { id } = await params;
  return <EnquiryDetail id={id} />;
}
