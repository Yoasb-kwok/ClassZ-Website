import { NotificationPreferencesPage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Notification preferences",
  description: "Choose the updates you receive. Essential account and payment notices remain available.",
  url: "/account/notification-preferences",
});

export default function Page() {
  return <NotificationPreferencesPage />;
}
