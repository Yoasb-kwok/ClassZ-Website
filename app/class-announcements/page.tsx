import { ClassAnnouncementsPage } from "@/components/member/announcement-cards";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Class announcements",
  description: "Watercolour Wonders · Group A",
  url: "/class-announcements",
});

export default function Page() {
  return <ClassAnnouncementsPage />;
}
