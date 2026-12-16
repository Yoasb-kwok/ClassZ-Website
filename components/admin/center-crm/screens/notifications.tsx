"use client"

import Link from "next/link"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { learningRecordListPath } from "@/lib/activity-learning-record"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, MintTabs, crmPrimaryBtn, crmSecondaryBtn, panel, tx } from "@/components/admin/center-crm/screens/ui"

type Note = {
  id: string
  title: string
  body: string
  time: string
  filter: string
  unread?: boolean
}

const NOTES: Note[] = [
  { id: "enrol", title: "New paid enrolment", body: "Oscar Chan joined Watercolour Wonders", time: "2 min", filter: "enrolments" },
  { id: "record", title: "Learning Record overdue", body: "Oscar Chan · Junior Ceramics Group C · Lesson 9", time: "18 min", filter: "records", unread: true },
  { id: "replace", title: "Replacement time unavailable", body: "Parent cannot attend 28 Oct. Arrange another time for this child.", time: "44 min", filter: "schedule" },
  { id: "evidence", title: "Attendance evidence requested", body: "Oscar Chan · Junior Ceramics Group C · Attendance register requested by ClassZ CS.", time: "1 hr", filter: "payments" },
  { id: "promo", title: "Promotion approved", body: "Golden Top starts 22 Oct at 09:00.", time: "2 hr", filter: "promotions" },
  { id: "message", title: "New parent message", body: "A parent asked about the Saturday programme class.", time: "3 hr", filter: "messages" },
]

export function NotificationsScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const [filter, setFilter] = useState("all")
  const [selected, setSelected] = useState("replace")
  const [read, setRead] = useState(false)
  const [unreadOnly, setUnreadOnly] = useState(false)
  const id = shell.centerId
  const base = id ? `/admin/center-crm/${id}` : "/admin/center-crm/setup"
  const records = shell.href(learningRecordListPath("coach"))
  const schedule = shell.href(id ? `${base}/schedule` : base)
  const attendance = shell.href(id ? `${base}/attendance` : base)

  if (shell.role === "coach") {
    return (
      <CrmScreen>
        <CrmTitle title={tx(zh, "Notifications — Teaching", "通知 — 教學")} subtitle={tx(zh, "Updates for your assigned classes and learning records.", "你獲指派課堂及學習紀錄的更新。")} />
        {[
          [tx(zh, "Learning records due", "學習紀錄到期"), tx(zh, "Three records from 23 October are due by 30 October.", "10 月 23 日的三份紀錄須於 10 月 30 日前完成。"), records],
          [tx(zh, "Take attendance", "點名"), tx(zh, "Open today’s assigned class roster to check arrivals and contact guardians by phone.", "開啟今天獲指派的課堂名單，核對到達情況，並以電話聯絡監護人。"), attendance],
          [tx(zh, "Lesson updated", "課堂已更新"), tx(zh, "A replacement time or substitute teacher has been confirmed for an assigned class.", "獲指派課堂的補堂時間或代課老師已確認。"), schedule],
        ].map(([title, body, href]) => (
          <section key={title} className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{title}</h2>
            <p className="mt-2 text-[14px] leading-5">{body}</p>
            <Link href={href} className={`${crmSecondaryBtn} mt-3`}>{tx(zh, "Open", "開啟")}</Link>
          </section>
        ))}
      </CrmScreen>
    )
  }

  const visible = NOTES.filter((note) => (filter === "all" || note.filter === filter) && (!unreadOnly || (note.unread && !read)))
  const evidence = shell.href(id ? `${base}/module/payments?view=evidence` : base)

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Notifications", "通知")}
        subtitle={tx(zh, "Operational alerts, messages and status changes", "營運提示、訊息及狀態變更")}
        action={
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex h-9 items-center rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[510]">Central Studio</span>
            <button type="button" className="h-9 rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[590]" onClick={() => setUnreadOnly((value) => !value)}>
              {tx(zh, "Unread", "未讀")}
            </button>
            <button type="button" className="h-9 rounded-full border border-[#d9e6e3] bg-white px-3 text-[12px] font-[590]" onClick={() => setRead(true)}>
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
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_360px]">
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Today", "今天")}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {visible.map((note) => (
              <li key={note.id}>
                <button type="button" onClick={() => setSelected(note.id)} className={`w-full rounded-[16px] border px-4 py-3 text-left ${selected === note.id ? "border-[#0abab5]" : "border-[#e6eeec]"}`}>
                  <span className="flex items-start gap-3">
                    <span className="flex-1 text-[14px] font-[590] leading-5">{note.title}</span>
                    <span className={`text-[12px] font-[510] ${note.unread && !read ? "text-[#fc5555]" : "text-[#5b716d]"}`}>{note.time}</span>
                  </span>
                  <span className="mt-1 block text-[14px] leading-5 text-[#5b716d]">{note.body}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        {selected === "replace" ? (
          <aside className={panel}>
            <span className="inline-flex rounded-full bg-[#e7f6df] px-3 py-1 text-[12px] font-[510]">{tx(zh, "Action required", "需要行動")}</span>
            <h2 className="mt-3 text-[18px] font-[590] leading-6">{tx(zh, "Replacement time unavailable", "未能安排補堂時間")}</h2>
            <p className="mt-2 text-[14px] leading-5">{tx(zh, "Mia Chan cannot attend the proposed replacement. Arrange another time for Mia only.", "Mia Chan 未能出席建議的補堂。請只為 Mia 安排另一個時間。")}</p>
            <p className="mt-4 text-[12px] font-[510] text-[#5b716d]">{tx(zh, "Original lesson", "原本課堂")}</p>
            <p className="text-[14px] leading-5">23 Oct · Watercolour Wonders · Group B</p>
            <p className="mt-3 text-[12px] font-[510] text-[#5b716d]">{tx(zh, "Policy window", "政策期限")}</p>
            <p className="text-[14px] leading-5">{tx(zh, "Replacement must be confirmed and held by 22 Dec 2026", "補堂須於 2026 年 12 月 22 日前確認並完成")}</p>
            <div className="mt-4 rounded-[16px] bg-[#e7f6df] p-3 text-[14px] leading-5">
              <p className="font-[590]">{tx(zh, "ClassZ support is included", "包括 ClassZ 支援")}</p>
              <p className="mt-1">{tx(zh, "If no replacement can be agreed, ClassZ reviews the case with the centre before any refund.", "如果未能協定補堂，ClassZ 會先與中心覆核個案，然後才處理退款。")}</p>
            </div>
            <Link href={schedule} className={`${crmPrimaryBtn} mt-4 bg-[#0abab5] text-[#18302e]`}>{tx(zh, "Resolve this child", "處理這位學員")}</Link>
            <Link href={shell.href(`${base}/module/help`)} className={`${crmSecondaryBtn} mt-2`}>{tx(zh, "Open cancellation case", "開啟取消個案")}</Link>
          </aside>
        ) : selected === "evidence" ? (
          <aside className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Attendance evidence requested", "需要出席證明")}</h2>
            <p className="mt-2 text-[14px] leading-5">{NOTES[3].body}</p>
            <Link href={evidence} className={`${crmPrimaryBtn} mt-4`}>{tx(zh, "Submit evidence to ClassZ", "提交證明給 ClassZ")}</Link>
          </aside>
        ) : (
          <aside className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{NOTES.find((note) => note.id === selected)?.title}</h2>
            <p className="mt-2 text-[14px] leading-5">{NOTES.find((note) => note.id === selected)?.body}</p>
          </aside>
        )}
      </div>
    </CrmScreen>
  )
}
