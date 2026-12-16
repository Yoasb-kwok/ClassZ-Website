"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { learningRecordListPath } from "@/lib/activity-learning-record"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, MintTabs, crmSecondaryBtn, noClasses, noRecords, noUpdates, panel, signedLabel, tx } from "@/components/admin/center-crm/screens/ui"
import { useState } from "react"

export function NotificationsScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const [filter, setFilter] = useState("all")
  const id = shell.centerId
  const base = id ? `/admin/center-crm/${id}` : "/admin/center-crm/setup"
  const records = shell.href(learningRecordListPath("coach"))
  const schedule = shell.href(id ? `${base}/schedule` : base)
  const attendance = shell.href(id ? `${base}/attendance` : base)
  const branch = signedLabel(shell.branchLabel) || tx(zh, "No branch yet", "尚未設定分店")

  if (shell.role === "coach") {
    return (
      <CrmScreen>
        <CrmTitle title={tx(zh, "Notifications — Teaching", "通知 — 教學")} subtitle={tx(zh, "Updates for your assigned classes and learning records.", "你獲指派課堂及學習紀錄的更新。")} />
        {[
          [tx(zh, "Learning records due", "學習紀錄到期"), tx(zh, "No feedback queue", "尚未有回饋佇列"), records],
          [tx(zh, "Take attendance", "點名"), noClasses(zh), attendance],
          [tx(zh, "Lesson updated", "課堂已更新"), noRecords(zh), schedule],
        ].map(([title, body, href]) => (
          <section key={title} className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{title}</h2>
            <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">{body}</p>
            <Link href={href} className={`${crmSecondaryBtn} mt-3`}>{tx(zh, "Open", "開啟")}</Link>
          </section>
        ))}
      </CrmScreen>
    )
  }

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Notifications", "通知")}
        subtitle={tx(zh, "Operational alerts, messages and status changes", "營運提示、訊息及狀態變更")}
        action={
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex h-9 items-center rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[510]">{branch}</span>
            <button type="button" className="h-9 rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[590]">
              {tx(zh, "Unread", "未讀")}
            </button>
            <button type="button" className="h-9 rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[590]">
              {tx(zh, "Mark all read", "全部標為已讀")}
            </button>
          </div>
        }
      />
      <MintTabs
        value={filter}
        onChange={setFilter}
        items={[
          { id: "all", label: tx(zh, "All", "全部") },
          { id: "enrolments", label: tx(zh, "Enrolments", "報名") },
          { id: "schedule", label: tx(zh, "Schedule", "時間表") },
          { id: "records", label: tx(zh, "Learning Records", "學習紀錄") },
          { id: "payments", label: tx(zh, "Payments", "付款") },
          { id: "promotions", label: tx(zh, "Promotions", "推廣") },
        ]}
      />
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Today", "今天")}</h2>
        <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">{noUpdates(zh)}</p>
      </section>
    </CrmScreen>
  )
}
