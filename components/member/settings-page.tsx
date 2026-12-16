"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Bell,
  FileText,
  Heart,
  Languages,
  MessageCircle,
  Pencil,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { apiGet } from "@/lib/classz-api-client";
import { clearClasszSession } from "@/lib/classz-auth";
import { resolveUploadUrl } from "@/lib/resolve-upload-url";
import { MemberShell, SecondaryButton } from "@/components/member/chrome";

type Summary = {
  name: string | null;
  photo_url: string | null;
  children_count: number;
  bookings_count: number;
  years_on_classz: number;
  address: string | null;
};

const TILES: Array<{
  href: string;
  title: string;
  body: string;
  color: string;
  icon: LucideIcon;
}> = [
  { href: "/account/profile", title: "Personal details", body: "Your name, contact and photo", color: "#3B70E3", icon: UserRound },
  { href: "/account/children", title: "Child profiles", body: "Manage your family profiles", color: "#E68E39", icon: UsersRound },
  { href: "/account/transactions", title: "Transactions", body: "Payments, receipts and history", color: "#0ABAB5", icon: Wallet },
  { href: "/account/favorites", title: "Saved favourites", body: "Keep your next discoveries", color: "#D95585", icon: Heart },
  { href: "/account/language", title: "Language", body: "Choose your preferred language", color: "#7B60D6", icon: Languages },
  { href: "/change-password", title: "Change password", body: "Keep your account secure", color: "#3B70E3", icon: ShieldCheck },
  { href: "/terms", title: "Terms & Conditions", body: "Read how ClassZ works", color: "#5E5E5E", icon: FileText },
  { href: "/faqs", title: "Help centre", body: "Find answers and get support", color: "#318E70", icon: MessageCircle },
  { href: "/inbox", title: "Inbox", body: "Your centre conversations", color: "#0ABAB5", icon: MessageCircle },
  { href: "/notifications", title: "Notifications", body: "Stay up to date", color: "#E68E39", icon: Bell },
  { href: "/account/requests", title: "My requests", body: "Track requests and saved drafts", color: "#318E70", icon: FileText },
  { href: "/account/billing", title: "Billing & Zing", body: "Manage payment preferences", color: "#7B60D6", icon: Wallet },
  {
    href: "/account/notification-preferences",
    title: "Notification preferences",
    body: "Choose which updates you receive",
    color: "#3B70E3",
    icon: SlidersHorizontal,
  },
];

export function AccountSettingsPage() {
  const router = useRouter();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    apiGet<Summary>("/me/summary", "student")
      .then((data) => {
        if (alive) setSummary(data);
      })
      .catch(() => {
        if (alive) setSummary(null);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const name = summary?.name?.trim() || "";
  const photo = summary?.photo_url ? resolveUploadUrl(summary.photo_url) : "";
  const stats = summary
    ? [
        { value: summary.children_count, label: "Children" },
        { value: summary.bookings_count, label: "Bookings" },
        { value: summary.years_on_classz, label: "Years on ClassZ" },
      ]
    : [];

  return (
    <MemberShell active="settings">
      <div className="flex w-full max-w-[946px] flex-col gap-[18px] px-2 py-2 sm:px-6">
        <div>
          <h1 className="text-[28px] font-[590] text-[#212121]">Account settings</h1>
          <p className="mt-1.5 text-base text-[#6B6B6B]">Manage your profile, family, security and preferences.</p>
        </div>
        <div className="flex flex-col gap-6 border-b border-[#E0E0E0] pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-h-[150px] flex-1 flex-col justify-between gap-6 py-4">
            <div>
              {loading ? <p className="text-sm text-[#717171]">Loading…</p> : null}
              {!loading && !summary ? <p className="text-sm text-[#717171]">Could not load this page.</p> : null}
              {name ? <p className="text-[22px] font-[590] text-black">Hello, {name}!</p> : null}
            </div>
            <div className="flex items-stretch gap-2">
              {stats.map((stat, i) => (
                <div key={stat.label} className="flex min-w-0 flex-1 items-stretch gap-2">
                  {i > 0 ? <span aria-hidden className="w-px bg-[#E0E0E0]" /> : null}
                  <div>
                    <p className="text-lg font-[590] text-[#222]">{stat.value}</p>
                    <p className="text-base font-[590] text-[#222]">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Link href="/account/profile" className="relative size-[150px] shrink-0 self-center" aria-label="Personal details">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt="" className="size-[150px] rounded-full object-cover" />
            ) : (
              <span className="block size-[150px] rounded-full bg-[#EBEBEB]" aria-hidden />
            )}
            <span className="absolute bottom-0 right-0 flex size-[30px] items-center justify-center rounded-full bg-[#0ABAB5] shadow-[0_5px_4px_rgba(0,0,0,0.12)]">
              <Pencil className="size-4 text-white" strokeWidth={2} />
            </span>
          </Link>
        </div>
        <h2 className="text-lg font-[590] text-[#212121]">Settings</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.title}
                href={tile.href}
                className="flex h-[100px] items-start gap-3 rounded-2xl border border-[#DADADA] bg-white px-4 py-6"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: tile.color }}>
                  <Icon className="size-6" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-[590] leading-6 text-[#222]">{tile.title}</span>
                  <span className="block text-sm leading-5 text-[#5E5E5E]">{tile.body}</span>
                </span>
                <ArrowUpRight className="size-6 shrink-0 text-[#222]" strokeWidth={1.75} />
              </Link>
            );
          })}
        </div>
        <div className="flex justify-end gap-3">
          <SecondaryButton href="/delete-account" className="h-12 w-[180px] rounded-[10px] text-[15px] text-[#C72929]">
            Delete account
          </SecondaryButton>
          <button
            type="button"
            onClick={() => {
              clearClasszSession();
              router.push("/");
            }}
            className="inline-flex h-12 w-[140px] items-center justify-center rounded-[10px] bg-[#212121] text-[15px] font-[590] text-white"
          >
            Log out
          </button>
        </div>
      </div>
    </MemberShell>
  );
}
