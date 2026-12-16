"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, crmSecondaryBtn, panel, tx } from "@/components/admin/center-crm/screens/ui"

const CURRENT = [
  ["Watercolour Wonders · Group A", "/center-crm/photo-1.jpg", "6 Sep 2026 – 25 Oct 2026 · 10:00–11:30", "Bobo Wong · 8 lessons", "6 / 10 ClassZ bookings · 4 places remaining", "Enrolment closed · First lesson has started"],
  ["Watercolour Wonders · Group B", "/center-crm/photo-1.jpg", "21 Aug 2026 – 23 Oct 2026 · 14:00–16:00", "Athena Wang · 10 lessons", "4 / 10 ClassZ bookings · 6 places remaining", "Replacement pending · Remains active until resolved"],
  ["Maths & Words · Group D", "/center-crm/photo-3.jpg", "6 Sep 2026 – 25 Oct 2026 · 14:00–15:30", "Shelly Tam · 8 lessons", "5 / 8 ClassZ bookings · 3 places remaining", "Enrolment closed · First lesson has started"],
  ["Junior Ceramics · Group F", "/center-crm/photo-2.jpg", "25 Oct 2026 – 15 Nov 2026 · 16:00–17:00", "Marcus Lee · 15 lessons", "1 / 8 ClassZ bookings · 7 places remaining", "Enrolment closed · First lesson has started"],
]

const UPCOMING = [
  ["Maths & Words · Group E", "/center-crm/photo-3.jpg", "15 Nov 2026 – 17 Jan 2027 · 14:00–15:30", "Shelly Tam · 10 lessons", "6 / 8 ClassZ bookings · 2 places remaining", "Open until the first lesson starts · Full schedules remain visible"],
  ["Junior Ceramics · Group G", "/center-crm/photo-2.jpg", "29 Nov 2026 – 20 Dec 2026 · 16:00–17:00", "Marcus Lee · 4 lessons", "0 / 8 ClassZ bookings · 8 places remaining", "Open until the first lesson starts · Full schedules remain visible"],
]

export function EnrolmentsScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const schedule = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/schedule` : "/admin/center-crm/setup")

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Enrolments", "報名")}
        subtitle={tx(zh, "ClassZ bookings at the selected centre. Centre-managed attendees are excluded from these counts.", "所選中心的 ClassZ 報名。中心自行管理的出席者不計入這些數字。")}
      />
      <Group zh={zh} title={tx(zh, "Current schedules", "目前檔期")} rows={CURRENT} href={schedule} />
      <Group zh={zh} title={tx(zh, "Upcoming schedules", "即將開始的檔期")} rows={UPCOMING} href={schedule} />
    </CrmScreen>
  )
}

function Group({ zh, title, rows, href }: { zh: boolean; title: string; rows: string[][]; href: string }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-[20px] font-[590] leading-[26px]">{title}</h2>
      {rows.map((row) => (
        <article key={row[0]} className={`${panel} flex flex-col gap-4 sm:flex-row sm:items-center`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={row[1]} alt="" className="h-[84px] w-[120px] shrink-0 rounded-[12px] object-cover" />
          <div className="min-w-0 flex-1">
            <h3 className="text-[16px] font-[590] leading-[22px]">{row[0]}</h3>
            <p className="text-[14px] font-[590] leading-5">{row[2]}</p>
            <p className="text-[14px] leading-5 text-[#5b716d]">{row[3]}</p>
            <p className="text-[14px] leading-5">{row[4]}</p>
            <p className="text-[12px] leading-4 text-[#5b716d]">{row[5]}</p>
          </div>
          <Link href={href} className={crmSecondaryBtn}>{tx(zh, "View schedule", "查看時間表")}</Link>
        </article>
      ))}
    </section>
  )
}
