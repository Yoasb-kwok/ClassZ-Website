import { NewRequestPage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "New request",
  description: "Choose a topic and tell us what happened.",
  url: "/account/requests/new",
});

export default function Page() {
  return <NewRequestPage />;
}
