import { ClassCheckInPage } from "@/components/member/announcement-cards";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Verification code",
  description: "Have your code or QR code ready for the coach.",
  url: "/class-check-in",
});

export default function Page() {
  return <ClassCheckInPage />;
}
