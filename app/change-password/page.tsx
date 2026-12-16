import { ChangePasswordPage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Change password",
  description: "Keep access to your account secure.",
  url: "/change-password",
});

export default function Page() {
  return <ChangePasswordPage />;
}
