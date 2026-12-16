import { RequestDetailsPage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Request details",
  description: "Your request and its latest update.",
  url: "/account/requests",
});

export default function Page() {
  return <RequestDetailsPage />;
}
