import { EditChildProfilePage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Child profile",
  description: "Keep the details shared with the child’s enrolled centres up to date.",
  url: "/account/children/edit",
});

export default function Page() {
  return <EditChildProfilePage />;
}
