"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { PublicPage } from "@/components/member/chrome";
import { ClassAnnouncementsCard } from "@/components/member/announcement-cards";

const THREAD = {
  name: "AAA Art Centre",
  kind: "Private conversation",
  date: "25 Oct",
  role: "Centre",
  note: "Messages are private between you and this centre.",
  message: "Hello! How can we help with your booking?",
};

export function InboxPage() {
  const [tab, setTab] = useState<"chats" | "announcements">("chats");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return THREAD.name.toLowerCase().includes(q);
  }, [query]);

  return (
    <PublicPage>
      <div className="flex min-h-[640px] flex-col bg-white lg:flex-row">
        <section className="flex w-full flex-col gap-5 px-6 py-8 lg:max-w-[540px] lg:px-8">
          <div className="relative flex h-9 items-center justify-center">
            <Link href="/" aria-label="Back" className="absolute left-0 flex size-9 items-center justify-center rounded-full text-[#222]">
              <ArrowLeft className="size-4" strokeWidth={1.75} />
            </Link>
            <h1 className="text-base leading-6 text-[#222]">Inbox</h1>
          </div>
          <div className="flex gap-2" role="tablist" aria-label="Inbox">
            {(
              [
                ["chats", "Chats"],
                ["announcements", "Announcements"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`flex h-[52px] flex-1 items-center justify-center rounded-xl border bg-white px-6 text-base font-[590] text-[#222] ${
                  tab === id ? "border-[#222]" : "border-[#DADADA]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="flex flex-col gap-2">
            <span className="text-sm leading-5 text-[#212121]">Search conversations</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. AAA Art Centre"
              className="min-h-[58px] rounded-xl border border-[#DADADA] px-4 text-base placeholder:text-[#B0B0B0] focus:outline-none focus:ring-2 focus:ring-[#0ABAB5]"
            />
          </label>
          {tab === "chats" && visible ? (
            <button type="button" className="flex items-center gap-5 py-8 text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/member/aaa-art-centre.png" alt="" width={50} height={50} className="size-[50px] rounded-full object-cover" />
              <span>
                <span className="block text-base font-[590] text-[#222]">{THREAD.name}</span>
                <span className="block text-sm font-[590] text-[#222]">{THREAD.kind}</span>
                <span className="mt-1 flex gap-2.5 text-xs text-[#5E5E5E]">
                  <span>{THREAD.date}</span>
                  <span>{THREAD.role}</span>
                </span>
              </span>
            </button>
          ) : null}
        </section>
        <div className="hidden w-px bg-[#DADADA] lg:block" aria-hidden />
        <section className="flex min-h-[520px] flex-1 flex-col justify-between border-t border-[#EBEBEB] lg:border-t-0">
          {tab === "announcements" ? (
            <div className="p-8">
              <ClassAnnouncementsCard onClose={() => setTab("chats")} />
            </div>
          ) : (
            <>
              <div>
                <div className="flex items-center gap-4 px-4 pb-5 pt-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/member/aaa-art-centre.png" alt="" width={50} height={50} className="size-[50px] rounded-full object-cover" />
                  <div>
                    <p className="text-base font-[510] leading-7 text-black">{THREAD.name}</p>
                    <p className="text-xs leading-normal text-[#7A7A7A]">{THREAD.note}</p>
                  </div>
                </div>
                <div className="h-px bg-[#E0E0E0]" />
                <div className="px-8 py-4">
                  <div className="max-w-[620px] rounded-xl bg-[#F5F5F5] px-3 py-2">
                    <p className="text-base leading-6 text-[#222]">{THREAD.message}</p>
                    <p className="mt-1.5 text-xs leading-[18px] text-[#5E5E5E]">{THREAD.name}</p>
                  </div>
                </div>
              </div>
              <form
                className="flex items-end gap-4 p-8"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDraft("");
                }}
              >
                <label className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className="text-sm leading-5 text-[#212121]">Message</span>
                  <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Type a message"
                    className="min-h-[120px] w-full rounded-3xl border border-[#DADADA] px-4 py-4 text-base placeholder:text-[#B0B0B0] focus:outline-none focus:ring-2 focus:ring-[#0ABAB5]"
                  />
                </label>
                <button
                  type="submit"
                  aria-label="Send message"
                  className="mb-2 flex size-10 items-center justify-center rounded-full bg-[#0ABAB5] text-white"
                >
                  <Send className="size-5" fill="currentColor" strokeWidth={0} />
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </PublicPage>
  );
}
