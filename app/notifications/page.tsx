import { NotificationsPage } from "@/components/member/notifications-page";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Notifications",
  description: "Choose a notification to open its related lesson, conversation, record or request.",
  url: "/notifications",
});

export default function Page() {
  return <NotificationsPage />;
}
