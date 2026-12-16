import { TransactionDetailsPage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Transaction details",
  description: "No transactions found.",
  url: "/account/transactions",
});

export default function Page() {
  return <TransactionDetailsPage />;
}
