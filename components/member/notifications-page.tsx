"use client";

import { PublicPage, SecondaryButton } from "@/components/member/chrome";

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
          <p className="text-sm text-[#717171]">No content yet.</p>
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
