import { PromotionDetailsPage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Promotion details",
  description: "Apply this promotion to the booking at checkout.",
  url: "/account/promotions",
});

export default function Page() {
  return <PromotionDetailsPage />;
}