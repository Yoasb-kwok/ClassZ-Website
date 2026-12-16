import { LanguagePage } from "@/components/member/account-forms";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Language",
  description: "Choose the language used for your account and ClassZ updates.",
  url: "/account/language",
});

export default function Page() {
  return <LanguagePage />;
}
