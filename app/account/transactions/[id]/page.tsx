import { TransactionDetailsPage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Transaction details",
  description: "The included fee is part of the paid total; it is not charged again.",
  url: "/account/transactions/CZ-20260802-001",
});

export default function Page() {
  return <TransactionDetailsPage />;
}
