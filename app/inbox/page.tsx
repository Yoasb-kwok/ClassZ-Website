import { InboxPage } from "@/components/member/inbox-page";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Inbox",
  description: "Messages are private between you and this centre.",
  url: "/inbox",
});

export default function Page() {
  return <InboxPage />;
}
