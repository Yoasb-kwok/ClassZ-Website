"use client";

import Link from "next/link";
import { PublicPage, SecondaryButton } from "@/components/member/chrome";

const ITEMS = [
  {
    title: "Your lesson schedule",
    body: "View dates and details for your family.",
    href: "/schedule",
  },
  {
    title: "AAA Art Centre",
    body: "Open your private conversation.",
    href: "/inbox",
  },
  {
    title: "New learning record",
    body: "Read Oscar’s latest learning record.",
    href: "/account/academic",
  },
  {
    title: "Request update",
    body: "Check your cancellation request.",
    href: "/account/requests/CZ-CS-1048",
  },
];

export function NotificationsPage() {
  return (
    <PublicPage>
      <div className="flex flex-col gap-8 px-6 py-8 lg:flex-row lg:px-8">
        <section className="flex w-full max-w-[450px] flex-col gap-5">
          <h1 className="text-[28px] font-[590] leading-9 text-[#222]">Notifications</h1>
          <div className="flex flex-wrap gap-4">
            <SecondaryButton className="w-[220px]">Mark all as read</SecondaryButton>
            <SecondaryButton href="/account/notification-preferences" className="w-[200px]">
              Preferences
            </SecondaryButton>
          </div>
          {ITEMS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="flex flex-col gap-2 rounded-xl border border-[#E0E0E0] bg-white p-6 text-left"
            >
              <span className="text-base font-[590] leading-6 text-[#222]">{item.title}</span>
              <span className="text-base leading-6 text-[#222]">{item.body}</span>
              <span className="text-xs leading-[18px] text-[#5E5E5E]">View details</span>
            </Link>
          ))}
        </section>
        <section className="flex max-w-[836px] flex-1 flex-col gap-6 px-0 lg:px-8">
          <h2 className="text-[22px] font-[590] leading-[30px] text-[#222]">Stay up to date</h2>
          <p className="text-base leading-6 text-[#222]">
            Choose a notification to open its related lesson, conversation, record or request.
          </p>
          <p className="text-sm leading-5 text-[#5E5E5E]">Read and unread notifications stay available in your history.</p>
        </section>
      </div>
    </PublicPage>
  );
}
