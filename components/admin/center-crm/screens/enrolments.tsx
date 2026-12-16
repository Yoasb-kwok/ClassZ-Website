"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, crmSecondaryBtn, noFinance, panel, tx } from "@/components/admin/center-crm/screens/ui"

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
      <Group zh={zh} title={tx(zh, "Current schedules", "目前檔期")} href={schedule} />
      <Group zh={zh} title={tx(zh, "Upcoming schedules", "即將開始的檔期")} href={schedule} />
    </CrmScreen>
  )
}

function Group({ zh, title, href }: { zh: boolean; title: string; href: string }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-[20px] font-[590] leading-[26px]">{title}</h2>
      <article className={`${panel} flex flex-col gap-3 sm:flex-row sm:items-center`}>
        <p className="min-w-0 flex-1 text-[14px] leading-5 text-[#5b716d]">{noFinance(zh)}</p>
        <Link href={href} className={crmSecondaryBtn}>{tx(zh, "View schedule", "查看時間表")}</Link>
      </article>
    </section>
  )
}
