import { MyRequestsPage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "My requests",
  description: "Track requests and continue saved drafts.",
  url: "/account/requests",
});

export default function Page() {
  return <MyRequestsPage />;
}
