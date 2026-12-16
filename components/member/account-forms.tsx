"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  CardFrame,
  MemberShell,
  PageIntro,
  PrimaryButton,
  SecondaryButton,
  TextField,
} from "@/components/member/chrome";

function CheckBox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className="flex w-full items-center gap-4 text-left">
      <span
        className={`flex size-5 shrink-0 items-center justify-center rounded border ${
          checked ? "border-[#0ABAB5] bg-[#0ABAB5] text-white" : "border-[#CCC] bg-white"
        }`}
        aria-hidden
      >
        {checked ? <Check className="size-3" strokeWidth={3} /> : null}
      </span>
      <span className="text-sm leading-5 text-[#5E5E5E]">{label}</span>
    </button>
  );
}

export function ChangePasswordPage() {
  const router = useRouter();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");

  return (
    <MemberShell active="settings">
      <CardFrame>
        <PageIntro title="Change password" body="Keep access to your account secure." />
        <form
          className="flex w-full flex-col gap-[18px]"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <TextField label="Current password *" placeholder="Enter current password" type="password" required value={current} onChange={setCurrent} />
          <TextField label="New password *" placeholder="At least 8 characters" type="password" required value={next} onChange={setNext} />
          <TextField label="Confirm new password *" placeholder="Enter the same password" type="password" required value={confirm} onChange={setConfirm} />
          <div className="flex flex-wrap gap-4">
            <SecondaryButton href="/account/settings" className="w-[200px]">
              Cancel
            </SecondaryButton>
            <PrimaryButton
              className="w-[240px]"
              onClick={() => {
                if (next.length < 8 || next !== confirm || !current) return;
                router.push("/account/settings");
              }}
            >
              Save password
            </PrimaryButton>
          </div>
        </form>
      </CardFrame>
    </MemberShell>
  );
}

export function MyRequestsPage() {
  const router = useRouter();
  return (
    <MemberShell active="requests">
      <CardFrame>
        <PageIntro title="My requests" body="Track requests and continue saved drafts." />
        <PrimaryButton className="h-12 w-[220px]" onClick={() => router.push("/account/requests/new")}>
          New request
        </PrimaryButton>
        <p className="text-sm text-[#717171]">No content yet.</p>
      </CardFrame>
    </MemberShell>
  );
}

export function NewRequestPage() {
  const router = useRouter();
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");

  return (
    <MemberShell active="requests">
      <CardFrame>
        <PageIntro title="New request" body="Choose a topic and tell us what happened." />
        <p className="text-sm leading-5 text-[#5E5E5E]">Topic</p>
        <SecondaryButton className="h-12 w-full">General enquiry</SecondaryButton>
        <p className="text-sm leading-5 text-[#5E5E5E]">Booking</p>
        <SecondaryButton className="h-12 w-full">No booking selected</SecondaryButton>
        <form
          className="flex w-full flex-col gap-[18px]"
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/account/requests");
          }}
        >
          <TextField label="Subject *" placeholder="e.g. Help with my booking" required value={subject} onChange={setSubject} />
          <TextField label="Details *" placeholder="e.g. I need to change a lesson date." required multiline value={details} onChange={setDetails} />
          <SecondaryButton className="h-12 w-[280px]">Add a photo (optional)</SecondaryButton>
          <div className="flex flex-wrap gap-4">
            <SecondaryButton href="/account/requests" className="w-[180px]">
              Cancel
            </SecondaryButton>
            <SecondaryButton href="/account/requests" className="w-[200px]">
              Save draft
            </SecondaryButton>
            <PrimaryButton type="submit" className="h-12 w-[220px]">
              Submit request
            </PrimaryButton>
          </div>
        </form>
      </CardFrame>
    </MemberShell>
  );
}

export function RequestDetailsPage() {
  return (
    <MemberShell active="requests">
      <CardFrame>
        <PageIntro title="Request details" body="Your request and its latest update." />
        <p className="text-sm text-[#717171]">No content yet.</p>
        <p className="text-sm leading-5 text-[#5E5E5E]">
          Updates appear here after the ClassZ team reviews your request. Refund decisions are made by the ClassZ team.
        </p>
        <SecondaryButton href="/account/requests" className="w-[260px]">
          Back to my requests
        </SecondaryButton>
      </CardFrame>
    </MemberShell>
  );
}

export function BillingPage() {
  return (
    <MemberShell active="settings">
      <CardFrame>
        <PageIntro title="Billing & Zing" body="Manage payment methods and view your payments." />
        <h2 className="text-[22px] font-[590] leading-[30px] text-[#222]">Pay per booking</h2>
        <p className="text-base leading-6 text-[#222]">
          Pay for each programme at checkout. Your receipts retain the payment amount and any promotion applied.
        </p>
        <div className="flex flex-wrap gap-4">
          <SecondaryButton href="/account/transactions" className="w-[260px]">
            View transactions
          </SecondaryButton>
          <SecondaryButton className="w-[260px]">Payment methods</SecondaryButton>
        </div>
        <h2 className="text-[22px] font-[590] leading-[30px] text-[#222]">Zing balance</h2>
        <p className="text-sm leading-5 text-[#5E5E5E]">
          Memberships and Zing purchases are not available yet. You can continue booking individual programmes.
        </p>
        <SecondaryButton className="w-[300px]">Notify me when available</SecondaryButton>
      </CardFrame>
    </MemberShell>
  );
}

export function LanguagePage() {
  const { locale, setLocale } = useLanguage();
  const [choice, setChoice] = useState<"en" | "zh-TW">(locale === "zh-TW" ? "zh-TW" : "en");

  return (
    <MemberShell active="settings">
      <CardFrame>
        <PageIntro title="Language" body="Choose the language used for your account and ClassZ updates." />
        {(
          [
            ["en", "English"],
            ["zh-TW", "繁體中文"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setChoice(id)}
            className="flex w-full items-center gap-4 rounded-xl border border-[#E0E0E0] bg-white px-4 py-3.5 text-left"
          >
            <span className="flex-1 text-base leading-6 text-[#222]">{label}</span>
            <span
              className={`flex size-5 items-center justify-center rounded border ${
                choice === id ? "border-[#0ABAB5] bg-[#0ABAB5] text-white" : "border-[#CCC] bg-white"
              }`}
              aria-hidden
            >
              {choice === id ? <Check className="size-3" strokeWidth={3} /> : null}
            </span>
          </button>
        ))}
        <div className="flex flex-wrap gap-4">
          <SecondaryButton href="/account/settings" className="w-[200px]">
            Cancel
          </SecondaryButton>
          <PrimaryButton
            className="w-[240px]"
            onClick={() => {
              setLocale(choice);
            }}
          >
            Save language
          </PrimaryButton>
        </div>
      </CardFrame>
    </MemberShell>
  );
}

const PREFS = [
  {
    key: "lessons",
    title: "Lesson reminders",
    body: "Upcoming lessons and approved schedule changes.",
    initial: true,
  },
  {
    key: "messages",
    title: "Messages and announcements",
    body: "New centre messages and class announcements.",
    initial: true,
  },
  {
    key: "records",
    title: "Learning records",
    body: "Published feedback and learning updates.",
    initial: true,
  },
  {
    key: "offers",
    title: "Offers and promotions",
    body: "Optional offers from ClassZ.",
    initial: false,
  },
] as const;

export function NotificationPreferencesPage() {
  const router = useRouter();
  const [on, setOn] = useState<Record<string, boolean>>(
    Object.fromEntries(PREFS.map((p) => [p.key, p.initial])),
  );

  return (
    <MemberShell active="settings">
      <CardFrame>
        <PageIntro
          title="Notification preferences"
          body="Choose the updates you receive. Essential account and payment notices remain available."
        />
        {PREFS.map((pref) => (
          <button
            key={pref.key}
            type="button"
            onClick={() => setOn((prev) => ({ ...prev, [pref.key]: !prev[pref.key] }))}
            className="flex w-full items-center gap-4 rounded-xl border border-[#E0E0E0] bg-white px-4 py-3.5 text-left"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-base font-[590] leading-6 text-[#222]">{pref.title}</span>
              <span className="block text-sm leading-5 text-[#5E5E5E]">{pref.body}</span>
            </span>
            <span
              className={`flex size-5 shrink-0 items-center justify-center rounded border ${
                on[pref.key] ? "border-[#0ABAB5] bg-[#0ABAB5] text-white" : "border-[#CCC] bg-white"
              }`}
              aria-hidden
            >
              {on[pref.key] ? <Check className="size-3" strokeWidth={3} /> : null}
            </span>
          </button>
        ))}
        <PrimaryButton className="w-[240px]" onClick={() => router.push("/notifications")}>
          Done
        </PrimaryButton>
      </CardFrame>
    </MemberShell>
  );
}

export function EditChildProfilePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [support, setSupport] = useState("");
  const [guardian, setGuardian] = useState(false);
  const [share, setShare] = useState(false);

  return (
    <MemberShell active="children">
      <CardFrame>
        <PageIntro title="Child profile" body="Keep the details shared with the child’s enrolled centres up to date." />
        <form
          className="flex w-full flex-col gap-[18px]"
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/account/children");
          }}
        >
          <TextField label="Full name *" placeholder="" required value={name} onChange={setName} />
          <TextField label="Date of birth *" placeholder="" required value={dob} onChange={setDob} />
          <TextField label="Guardian contact number" placeholder="" value={phone} onChange={setPhone} />
          <TextField
            label="Learning support information (optional)"
            placeholder=""
            multiline
            value={support}
            onChange={setSupport}
          />
          <CheckBox checked={guardian} onChange={setGuardian} label="I am this child’s parent or authorised guardian." />
          <CheckBox checked={share} onChange={setShare} label="I agree to share these details with the centres where this child is enrolled." />
          <div className="flex flex-wrap gap-4">
            <SecondaryButton href="/account/children" className="w-[200px]">
              Cancel
            </SecondaryButton>
            <PrimaryButton type="submit" className="w-[240px]">
              Save profile
            </PrimaryButton>
            <SecondaryButton href="/programs" className="h-[52px] w-[240px]">
              Use for booking
            </SecondaryButton>
          </div>
        </form>
      </CardFrame>
    </MemberShell>
  );
}

export function TransactionDetailsPage() {
  return (
    <MemberShell active={null}>
      <div className="flex w-full max-w-[600px] flex-col gap-5 rounded-2xl bg-white p-8">
        <h1 className="text-[32px] font-[590] leading-10 text-[#222]">Transaction details</h1>
        <p className="text-sm text-[#717171]">No transactions found.</p>
        <Link href="/account/transactions" className="flex w-full items-center justify-center rounded-lg bg-[#222] py-3.5 text-base font-[590] text-white">
          Close
        </Link>
        <SecondaryButton className="h-[52px] w-[340px]">Preview receipt PDF</SecondaryButton>
      </div>
    </MemberShell>
  );
}

export function PromotionDetailsPage() {
  return (
    <MemberShell active={null}>
      <div className="flex w-full max-w-[600px] flex-col gap-5 rounded-2xl bg-white p-8">
        <h1 className="text-[32px] font-[590] leading-10 text-[#222]">Promotion details</h1>
        <p className="text-sm text-[#717171]">No promotion codes available yet.</p>
        <Link href="/account/billing" className="flex w-full items-center justify-center rounded-lg bg-[#222] py-3.5 text-base font-[590] text-white">
          Close
        </Link>
      </div>
    </MemberShell>
  );
}
