"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { learningRecordListPath } from "@/lib/activity-learning-record"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmIcon } from "@/components/admin/center-crm/crm-icon"
import { Bars, CrmScreen, CrmTitle, metricCard, panel, tx } from "@/components/admin/center-crm/screens/ui"

const REVENUE = [64, 92, 78, 128, 156, 132, 184, 210]
const GROWTH = [34, 48, 72, 62, 94, 118, 102]
const REPORT = [70, 92, 82, 124, 146, 174]

export function BusinessOverview() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const view = useSearchParams().get("view")
  const id = shell.centerId
  const base = id ? `/admin/center-crm/${id}` : "/admin/center-crm/setup"
  const schedule = shell.href(id ? `${base}/schedule` : base)
  const records = shell.href(learningRecordListPath(shell.role === "coach" ? "coach" : "center_admin"))
  const notifications = shell.href(id ? `${base}/module/notifications` : base)
  const promotions = shell.href(id ? `${base}/module/promotions` : base)
  const programmes = shell.href(id ? `${base}/programs` : base)
  const attendance = shell.href(id ? `${base}/attendance` : base)
  const report = shell.href(id ? `${base}/module/business?view=report` : base)

  if (view === "report") {
    return (
      <CrmScreen>
        <CrmTitle
          title={tx(zh, "Reports", "報告")}
          subtitle={tx(zh, "CSV export prepared for All centres · Oct 2026. No CRM data was changed.", "已為全部中心準備 2026 年 10 月的 CSV 匯出。CRM 資料沒有改動。")}
          action={
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-[510] text-[#5b716d]">{tx(zh, "All centres", "全部中心")}</span>
              <span className="rounded-full border border-[#d9e6e3] bg-white px-3 py-2 text-[12px] font-[510] text-[#5b716d]">Oct 2026</span>
              <span className="inline-flex h-10 items-center rounded-[8px] bg-[#0abab5] px-4 text-[14px] font-[590] text-white">
                {tx(zh, "Exported ✓", "已匯出 ✓")}
              </span>
            </div>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Metric label={tx(zh, "Revenue", "收入")} value="HK$184,920" delta="+12.4%" />
          <Metric label={tx(zh, "Enrolments", "報名")} value="286" delta="+22" />
          <Metric label={tx(zh, "Attendance", "出席")} value="92%" delta="+3.1%" />
          <Metric label={tx(zh, "Message-to-enrolment", "訊息轉報名")} value="31%" delta="+4.8%" />
        </div>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Revenue trend", "收入趨勢")}</h2>
            <div className="mt-4">
              <Bars heights={REPORT} barClass="w-[46px] rounded-[5px]" />
              <div className="mt-2 flex justify-between text-[12px] text-[#5b716d]">
                {["May", "Jun", "Jul", "Aug", "Sep", "Oct"].map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>
            </div>
          </section>
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Enrolment mix", "報名組合")}</h2>
            <ul className="mt-4 flex flex-col gap-3 text-[14px] leading-5">
              {[
                ["1", "Visual Arts", "42%"],
                ["2", "Coding & STEM", "28%"],
                ["3", "Language", "18%"],
                ["4", "Ceramics & Craft", "12%"],
              ].map(([rank, name, share]) => (
                <li key={rank} className="flex items-center gap-3">
                  <span className="w-4 text-[#5b716d]">{rank}</span>
                  <span className="flex-1">{name}</span>
                  <span>{share}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Operational insights", "營運洞察")}</h2>
          <ul className="mt-3 flex flex-col gap-3">
            <Insight
              text={tx(zh, "Watercolour has the strongest message-to-enrolment conversion.", "Watercolour 的訊息轉報名表現最好。")}
              action={tx(zh, "View program", "查看課程")}
              href={programmes}
            />
            <Insight
              text={tx(zh, "Kowloon attendance fell 4.2% week over week.", "九龍出席按週下降 4.2%。")}
              action={tx(zh, "Review attendance", "查看出席")}
              href={attendance}
            />
            <Insight
              text={tx(zh, "Seven Learning Records are overdue and affect payout review.", "有七份學習紀錄已逾期，並影響撥款審核。")}
              action={tx(zh, "Open queue", "開啟佇列")}
              href={records}
            />
          </ul>
        </section>
      </CrmScreen>
    )
  }

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Business overview", "業務總覽")}
        subtitle={tx(zh, "Central Studio · October 2026", "Central Studio · 2026 年 10 月")}
        action={
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex h-9 items-center rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[510] text-[#5b716d]">Central Studio</span>
            <span className="inline-flex h-9 items-center rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[510] text-[#5b716d]">Oct 2026</span>
            <Link href={report} className="inline-flex h-9 items-center rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[590] text-[#18302e]">
              {tx(zh, "Reports", "報告")}
            </Link>
          </div>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label={tx(zh, "Total revenue", "總收入")} value="HK$184,920" delta="+12.4%" helper={tx(zh, "Net centre value", "中心淨值")} />
        <Metric label={tx(zh, "Active students", "在讀學員")} value="10" delta={tx(zh, "+2 this month", "本月 +2")} helper={tx(zh, "6 ClassZ-linked · 4 centre-managed", "6 位 ClassZ 連結 · 4 位中心管理")} />
        <Metric label={tx(zh, "Attendance", "出席")} value="92%" delta="+3.1%" helper={tx(zh, "32 marked attendances", "32 次已點名出席")} />
        <Link href={records} className={metricCard}>
          <MetricBody label={tx(zh, "Learning Records", "學習紀錄")} value={tx(zh, "18 due", "18 份到期")} delta={tx(zh, "7 overdue", "7 份逾期")} helper={tx(zh, "Submit within 7 days", "請於 7 日內提交")} />
        </Link>
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_328px]">
        <section className={panel}>
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Revenue & enrolment trend", "收入與報名趨勢")}</h2>
              <p className="text-[11px] leading-[15px] text-[#5b716d]">{tx(zh, "Last 8 weeks · ClassZ marketplace only", "最近 8 週 · 只計 ClassZ 市集")}</p>
            </div>
            <span className="inline-flex h-9 items-center rounded-full border border-[#d9e6e3] px-3 text-[12px] font-[510] text-[#5b716d]">{tx(zh, "Revenue", "收入")}</span>
          </div>
          <div className="mt-4 overflow-x-auto">
            <Bars heights={REVENUE} />
          </div>
        </section>
        <section className={panel}>
          <div className="flex items-center gap-3">
            <h2 className="flex-1 text-[16px] font-[590] leading-[22px]">{tx(zh, "Action queue", "待辦")}</h2>
            <Link href={notifications} className="text-[12px] font-[510] text-[#222]">{tx(zh, "View activity", "查看動態")}</Link>
          </div>
          <ul className="mt-3 flex flex-col gap-4">
            <Queue title={tx(zh, "7 overdue Learning Records", "7 份逾期學習紀錄")} body={tx(zh, "Late-feedback charges apply only to required records, excluding absent children.", "遲交回饋只適用於必須提交的紀錄，缺席學員除外。")} status={tx(zh, "Urgent", "緊急")} tone="text-[#fc5555]" href={records} />
            <Queue title={tx(zh, "3 attendance lists unmarked", "3 份出席名單未點名")} body={tx(zh, "Today · Central branch", "今天 · 中環分店")} status={tx(zh, "Due", "到期")} href={attendance} />
            <Queue title={tx(zh, "Attendance evidence requested", "需要出席證明")} body="Oscar Chan · Group C · Due 27 Oct" status={tx(zh, "Review", "審核")} href={shell.href(id ? `${base}/module/payments?view=evidence` : base)} />
            <Queue title={tx(zh, "Replacement time unavailable", "未能安排補堂時間")} body="Mia Chan · Group B" status={tx(zh, "Arrange", "安排")} href={schedule} />
          </ul>
        </section>
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_328px]">
        <section className={panel}>
          <div className="flex items-center">
            <h2 className="flex-1 text-[16px] font-[590] leading-[22px]">{tx(zh, "Today’s sessions", "今日課堂")}</h2>
            <Link href={schedule} className="text-[12px] font-[510] text-[#222]">{tx(zh, "Open schedule", "開啟時間表")}</Link>
          </div>
          <ul className="mt-3">
            {[
              ["Watercolour Wonders", "Bobo Wong", "10:00–11:30"],
              ["Maths & Words", "Shelly Tam", "14:00–15:30"],
              ["Junior Ceramics", "Marcus Lee", "16:00–17:00"],
            ].map(([name, coach, time]) => (
              <li key={name} className="flex h-16 items-center gap-4 px-4 text-[14px] leading-5">
                <span className="size-4 rounded-[4px] border border-[#aab9b5]" aria-hidden />
                <span className="w-[34%] font-[590]">{name}</span>
                <span className="w-[28%]">{coach}</span>
                <span className="flex-1 text-[#5b716d]">{time}</span>
                <Link href={notifications} aria-label={tx(zh, "Notifications", "通知")} className="text-[#18302e]">
                  <CrmIcon name="bell" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <Link href={promotions} className={panel}>
          <div className="flex items-center">
            <h2 className="flex-1 text-[16px] font-[590] leading-[22px]">{tx(zh, "Marketplace growth", "市集成長")}</h2>
            <span className="text-[12px] font-[510]">{tx(zh, "Promotions", "推廣")}</span>
          </div>
          <span className="mt-3 inline-flex h-7 items-center rounded-full bg-[#cfece5] px-3 text-[12px] font-[510]">{tx(zh, "Golden Top live", "Golden Top 顯示中")}</span>
          <p className="mt-3 text-[20px] font-[590] leading-[26px]">{tx(zh, "12,480 impressions", "12,480 次曝光")}</p>
          <p className="mt-1 text-[14px] leading-5 text-[#5b716d]">{tx(zh, "342 programme views · 28 parent messages · 9 enrolments", "342 次課程瀏覽 · 28 則家長訊息 · 9 個報名")}</p>
          <p className="mt-2 text-[14px] font-[590] leading-5">{tx(zh, "HK$88.78 per enrolment", "每個報名 HK$88.78")}</p>
          <div className="mt-3">
            <Bars heights={GROWTH} />
          </div>
        </Link>
      </div>
    </CrmScreen>
  )
}

function Metric({ label, value, delta, helper }: { label: string; value: string; delta: string; helper?: string }) {
  return (
    <section className={metricCard}>
      <MetricBody label={label} value={value} delta={delta} helper={helper} />
    </section>
  )
}

function MetricBody({ label, value, delta, helper }: { label: string; value: string; delta: string; helper?: string }) {
  return (
    <>
      <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">{label}</p>
      <p className="text-[28px] font-[590] leading-[34px]">{value}</p>
      <p className="text-[12px] font-[510] leading-4">{delta}</p>
      {helper ? <p className="text-[11px] leading-[15px] text-[#6e7775]">{helper}</p> : null}
    </>
  )
}

function Queue({ title, body, status, tone = "text-[#5c5c5c]", href }: { title: string; body: string; status: string; tone?: string; href: string }) {
  return (
    <li>
      <Link href={href} className="flex items-start gap-3">
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-[590] leading-5">{title}</span>
          <span className="block text-[11px] leading-[15px] text-[#5b716d]">{body}</span>
        </span>
        <span className={`shrink-0 text-[12px] font-[510] leading-4 ${tone}`}>{status}</span>
      </Link>
    </li>
  )
}

function Insight({ text, action, href }: { text: string; action: string; href: string }) {
  return (
    <li className="flex flex-wrap items-center gap-3">
      <p className="min-w-0 flex-1 text-[14px] leading-5">· {text}</p>
      <Link href={href} className="inline-flex h-10 items-center rounded-full border border-[#d9e6e3] bg-white px-4 text-[14px] font-[590]">
        {action}
      </Link>
    </li>
  )
}
