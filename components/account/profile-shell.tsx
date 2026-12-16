"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MemberSidebar, type MemberNavKey } from "@/components/member/chrome";

/**
 * Profile pages keep their existing routes. The in-page navigation matches
 * the newer account sidebar (Discover through Settings). Delete account and
 * log out live on Account settings.
 */

const ACTIVE: Record<"about" | "children" | "transactions" | "favorites", MemberNavKey | null> = {
  about: null,
  children: "children",
  transactions: null,
  favorites: "favourites",
};

export function ProfileShell({
  active,
  children,
}: {
  active: "about" | "children" | "transactions" | "favorites";
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white text-ink">
      <Navbar />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-stretch px-6 py-6 md:flex-row md:px-12 lg:px-16">
        <MemberSidebar active={ACTIVE[active]} />

        {/* div (not <section>) — globals.css gives every <section>
            overflow-x: clip, which would horizontally clip the card's
            box-shadow; the card sits flush with this container's left edge.
            Capture Line 18: 32px off the sidebar, card right after it */}
        <div
          aria-hidden
          className="mx-8 hidden self-stretch w-px bg-[#EBEBEB] md:block"
        />

        <div className="min-w-0 flex-1">{children}</div>
      </div>
      <Footer />
    </main>
  );
}
