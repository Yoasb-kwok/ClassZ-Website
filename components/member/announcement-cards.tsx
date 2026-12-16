"use client";

import { PublicPage, SecondaryButton } from "@/components/member/chrome";

export function ClassAnnouncementsCard({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex w-full max-w-[420px] flex-col gap-4 rounded-3xl bg-white p-4">
      <h2 className="text-2xl font-[590] text-[#222]">Class announcements</h2>
      <p className="text-sm text-[#717171]">No content yet.</p>
      {onClose ? (
        <SecondaryButton className="h-[52px] w-full" onClick={onClose}>
          Close
        </SecondaryButton>
      ) : (
        <SecondaryButton href="/inbox" className="h-[52px] w-full">
          Close
        </SecondaryButton>
      )}
    </div>
  );
}

export function ClassAnnouncementsPage() {
  return (
    <PublicPage>
      <div className="flex justify-center px-6 py-16">
        <ClassAnnouncementsCard />
      </div>
    </PublicPage>
  );
}

export function ClassCheckInPage() {
  return (
    <PublicPage>
      <div className="flex justify-center px-6 py-16">
        <div className="flex w-full max-w-[420px] flex-col gap-4 rounded-3xl bg-white p-4">
          <h1 className="text-2xl font-[590] text-[#222]">Verification code</h1>
          <p className="text-sm text-[#222]">Have your code or QR code ready for the coach.</p>
          <p className="text-sm text-[#717171]">No content yet.</p>
          <SecondaryButton href="/schedule" className="h-[52px] w-full">
            Close
          </SecondaryButton>
        </div>
      </div>
    </PublicPage>
  );
}
