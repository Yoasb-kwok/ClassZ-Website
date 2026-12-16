import { BillingPage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Billing & Zing",
  description: "Manage payment methods and view your payments.",
  url: "/account/billing",
});

export default function Page() {
  return <BillingPage />;
}
