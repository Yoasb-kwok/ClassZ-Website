import { AccountSettingsPage } from "@/components/member/settings-page";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Account settings",
  description: "Manage your profile, family, security and preferences.",
  url: "/account/settings",
});

export default function Page() {
  return <AccountSettingsPage />;
}
