"use client";

import { PublicPage, SecondaryButton } from "@/components/member/chrome";

export function ClassAnnouncementsCard({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex w-full max-w-[420px] flex-col gap-4 rounded-3xl bg-white p-4">
      <h2 className="text-2xl font-[590] text-[#222]">Class announcements</h2>
      <p className="text-base font-[510] text-[#222]">Watercolour Wonders · Group A</p>
      <p className="text-base text-[#222]">Please bring your watercolour materials to the next lesson.</p>
      <p className="text-base text-[#222]">An apron is recommended for painting activities.</p>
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
          <p className="text-lg font-[590] text-[#222]">Watercolour Wonders</p>
          <p className="text-sm text-black">25 Oct 2026</p>
          <p className="text-base font-[510] text-black">Oscar Chan</p>
          <p className="text-sm text-[#222]">Have your code or QR code ready for the coach.</p>
          <p className="text-[32px] font-bold tracking-[0.2em] text-[#222]">1 1 1 1</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/member/check-in-qr.png" alt="" width={180} height={180} className="size-[180px] object-cover" />
          <SecondaryButton href="/schedule" className="h-[52px] w-full">
            Close
          </SecondaryButton>
        </div>
      </div>
    </PublicPage>
  );
}
