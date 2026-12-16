"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronsLeft,
  FileText,
  Heart,
  MessageCircle,
  Search,
  SlidersHorizontal,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getClasszSession } from "@/lib/classz-auth";
import { rememberSurface } from "@/lib/classz-site";

function useMarketplaceChrome() {
  useEffect(() => {
    rememberSurface("school");
  }, []);
}

export type MemberNavKey =
  | "discover"
  | "schedule"
  | "learning"
  | "favourites"
  | "inbox"
  | "notifications"
  | "requests"
  | "children"
  | "settings";

const NAV: Array<{
  key: MemberNavKey;
  href: string;
  label: string;
  section?: string;
  icon: LucideIcon;
}> = [
  { key: "discover", href: "/centres", label: "Discover", section: "EXPLORE", icon: Search },
  { key: "schedule", href: "/schedule", label: "Schedule", icon: CalendarDays },
  { key: "learning", href: "/account/academic", label: "Learning records", icon: BookOpen },
  { key: "favourites", href: "/account/favorites", label: "Saved favourites", icon: Heart },
  { key: "inbox", href: "/inbox", label: "Inbox", section: "STAY CONNECTED", icon: MessageCircle },
  { key: "notifications", href: "/notifications", label: "Notifications", icon: Bell },
  { key: "requests", href: "/account/requests", label: "My requests", icon: FileText },
  { key: "children", href: "/account/children", label: "Child profiles", section: "ACCOUNT", icon: UsersRound },
  { key: "settings", href: "/account/settings", label: "Settings", icon: SlidersHorizontal },
];

export function CompactFooter() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-auto">
      {open ? <Footer /> : null}
      <div className="flex h-14 items-center justify-between gap-2 border-t border-[#DADADA] bg-white px-4">
        <p className="text-xs text-[#222]">© 2025 ClassZ Limited. All rights reserved</p>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-[152px] items-center justify-center rounded-xl border border-[#DADADA] bg-white text-base font-[590] text-[#222]"
        >
          More
        </button>
      </div>
    </div>
  );
}

export function PublicPage({ children }: { children: React.ReactNode }) {
  useMarketplaceChrome();
  return (
    <main className="flex min-h-screen flex-col bg-white text-[#222]">
      <Navbar />
      <div className="flex-1">{children}</div>
      <CompactFooter />
    </main>
  );
}

export function MemberSidebar({ active }: { active?: MemberNavKey | null }) {
  useMarketplaceChrome();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const session = typeof window !== "undefined" ? getClasszSession() : null;
  const name = session?.user.name?.trim() || "Emily Chan";

  return (
    <aside className={`shrink-0 ${collapsed ? "w-[72px]" : "w-full md:w-[272px]"}`}>
      <div className="flex flex-col gap-2 py-6">
        <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between gap-8"}`}>
          {collapsed ? null : (
            <p className="text-xs font-[590] leading-5 tracking-normal text-[#5E5E5E]">YOUR CLASSZ</p>
          )}
          <button
            type="button"
            aria-label={collapsed ? "YOUR CLASSZ" : "Collapse sidebar"}
            onClick={() => setCollapsed((v) => !v)}
            className="flex size-9 items-center justify-center rounded-xl bg-[#EBEBEB] text-[#222]"
          >
            <ChevronsLeft className={`size-6 ${collapsed ? "rotate-180" : ""}`} strokeWidth={1.75} />
          </button>
        </div>
        {NAV.map((item) => {
          const Icon = item.icon;
          const on = active === item.key;
          return (
            <div key={item.key} className="flex flex-col gap-2">
              {item.section && !collapsed ? (
                <p className="pt-2 text-xs font-[590] leading-5 text-[#5E5E5E]">{item.section}</p>
              ) : null}
              <Link
                href={item.href}
                aria-current={on ? "page" : undefined}
                title={item.label}
                className={`flex items-start gap-3 rounded-xl px-4 py-3 text-base leading-6 text-[#222] ${
                  on ? "bg-[#EBEBEB]" : "bg-white hover:bg-[#F7F7F7]"
                } ${collapsed ? "justify-center px-0" : ""}`}
              >
                <Icon className="size-6 shrink-0" strokeWidth={1.75} />
                {collapsed ? null : <span>{item.label}</span>}
              </Link>
            </div>
          );
        })}
        <button
          type="button"
          onClick={() => router.push("/account/settings")}
          className={`mt-2 flex min-h-[74px] items-center gap-3 rounded-xl border border-[#DADADA] p-4 text-left ${
            collapsed ? "justify-center px-2" : ""
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/member/emily-avatar.png"
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-full object-cover"
          />
          {collapsed ? null : (
            <span className="min-w-0">
              <span className="block truncate text-sm font-[590] leading-5 text-[#222]">{name}</span>
              <span className="block text-xs leading-5 text-[#5E5E5E]">Your account</span>
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}

export function MemberShell({
  active,
  children,
}: {
  active?: MemberNavKey | null;
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col bg-white text-[#222]">
      <Navbar />
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-8 px-4 py-2 md:flex-row md:px-10 lg:px-20">
        <MemberSidebar active={active} />
        <div className="min-w-0 flex-1 py-8">{children}</div>
      </div>
      <CompactFooter />
    </main>
  );
}

export function PageIntro({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-[28px] font-[590] leading-9 text-[#222]">{title}</h1>
      <p className="text-base leading-6 text-[#6B6B6B]">{body}</p>
    </div>
  );
}

export function PrimaryButton({
  children,
  className = "",
  type = "button",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex h-[52px] items-center justify-center rounded-xl bg-[#222] px-6 text-base font-[590] text-white ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className = "",
  href,
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const cls = `inline-flex h-12 items-center justify-center rounded-xl border border-[#DADADA] bg-white px-6 text-base font-[590] text-[#222] ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function TextField({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  required,
  multiline,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  multiline?: boolean;
}) {
  return (
    <label className="flex w-full flex-col gap-2 text-left">
      <span className="text-sm leading-5 text-[#212121]">{label}</span>
      {multiline ? (
        <textarea
          required={required}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[120px] w-full rounded-3xl border border-[#DADADA] bg-white px-4 py-4 text-base leading-6 text-[#222] placeholder:text-[#B0B0B0] focus:outline-none focus:ring-2 focus:ring-[#0ABAB5]"
        />
      ) : (
        <input
          required={required}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[58px] w-full rounded-xl border border-[#DADADA] bg-white px-4 py-4 text-base leading-6 text-[#222] placeholder:text-[#B0B0B0] focus:outline-none focus:ring-2 focus:ring-[#0ABAB5]"
        />
      )}
    </label>
  );
}

export function CardFrame({ children }: { children: React.ReactNode }) {
  return <div className="flex w-full max-w-[946px] flex-col gap-[18px] rounded-3xl bg-white px-4 py-8 sm:px-12 sm:py-10">{children}</div>;
}
