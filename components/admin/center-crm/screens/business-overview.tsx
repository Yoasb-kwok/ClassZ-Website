"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { learningRecordListPath } from "@/lib/activity-learning-record"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, dash, metricCard, noClasses, noFinance, noUpdates, panel, signedLabel, tx } from "@/components/admin/center-crm/screens/ui"

export function BusinessOverview() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const view = useSearchParams().get("view")
  const id = shell.centerId
  const base = id ? `/admin/center-crm/${id}` : "/admin/center-crm/setup"
  const schedule = shell.href(id ? `${base}/schedule` : base)
  const records = shell.href(learningRecordListPath(shell.role === "coach" ? "coach" : "center_admin"))
  const promotions = shell.href(id ? `${base}/module/promotions` : base)
  const report = shell.href(id ? `${base}/module/business?view=report` : base)
  const branch = signedLabel(shell.branchLabel) || tx(zh, "No branch yet", "尚未設定分店")

  if (view === "report") {
    return (
      <CrmScreen>
        <CrmTitle
          title={tx(zh, "Reports", "報告")}
          subtitle={noFinance(zh)}
          action={<span className="text-[12px] font-[510] text-[#5b716d]">{tx(zh, "All centres", "全部中心")}</span>}
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Metric label={tx(zh, "Revenue", "收入")} />
          <Metric label={tx(zh, "Enrolments", "報名")} />
          <Metric label={tx(zh, "Attendance", "出席")} />
          <Metric label={tx(zh, "Message-to-enrolment", "訊息轉報名")} />
        </div>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Revenue trend", "收入趨勢")}</h2>
            <p className="mt-4 text-[14px] leading-5 text-[#5b716d]">{noFinance(zh)}</p>
          </section>
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Enrolment mix", "報名組合")}</h2>
            <p className="mt-4 text-[14px] leading-5 text-[#5b716d]">{noFinance(zh)}</p>
          </section>
        </div>
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Operational insights", "營運洞察")}</h2>
          <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">{noFinance(zh)}</p>
        </section>
      </CrmScreen>
    )
  }

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Business overview", "業務總覽")}
        subtitle={`${branch} · ${noFinance(zh)}`}
        action={
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex h-9 items-center rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[510] text-[#5b716d]">{branch}</span>
            <Link href={report} className="inline-flex h-9 items-center rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[590] text-[#18302e]">
              {tx(zh, "Reports", "報告")}
            </Link>
          </div>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label={tx(zh, "Total revenue", "總收入")} helper={tx(zh, "Net centre value", "中心淨值")} />
        <Metric label={tx(zh, "Active students", "在讀學員")} />
        <Metric label={tx(zh, "Attendance", "出席")} />
        <Link href={records} className={metricCard}>
          <MetricBody label={tx(zh, "Learning Records", "學習紀錄")} helper={tx(zh, "Submit within 7 days", "請於 7 日內提交")} />
        </Link>
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_328px]">
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Revenue & enrolment trend", "收入與報名趨勢")}</h2>
          <p className="text-[11px] leading-[15px] text-[#5b716d]">{tx(zh, "Last 8 weeks · ClassZ marketplace only", "最近 8 週 · 只計 ClassZ 市集")}</p>
          <p className="mt-4 text-[14px] leading-5 text-[#5b716d]">{noFinance(zh)}</p>
        </section>
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Action queue", "待辦")}</h2>
          <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">{noUpdates(zh)}</p>
        </section>
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_328px]">
        <section className={panel}>
          <div className="flex items-center">
            <h2 className="flex-1 text-[16px] font-[590] leading-[22px]">{tx(zh, "Today’s sessions", "今日課堂")}</h2>
            <Link href={schedule} className="text-[12px] font-[510] text-[#222]">{tx(zh, "Open schedule", "開啟時間表")}</Link>
          </div>
          <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">{noClasses(zh)}</p>
        </section>
        <Link href={promotions} className={panel}>
          <div className="flex items-center">
            <h2 className="flex-1 text-[16px] font-[590] leading-[22px]">{tx(zh, "Marketplace growth", "市集成長")}</h2>
            <span className="text-[12px] font-[510]">{tx(zh, "Promotions", "推廣")}</span>
          </div>
          <p className="mt-3 text-[20px] font-[590] leading-[26px]">{dash}</p>
          <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">{noFinance(zh)}</p>
        </Link>
      </div>
    </CrmScreen>
  )
}

function Metric({ label, helper }: { label: string; helper?: string }) {
  return (
    <section className={metricCard}>
      <MetricBody label={label} helper={helper} />
    </section>
  )
}

function MetricBody({ label, helper }: { label: string; helper?: string }) {
  return (
    <>
      <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">{label}</p>
      <p className="text-[28px] font-[590] leading-[34px]">{dash}</p>
      {helper ? <p className="text-[11px] leading-[15px] text-[#6e7775]">{helper}</p> : null}
    </>
  )
}
