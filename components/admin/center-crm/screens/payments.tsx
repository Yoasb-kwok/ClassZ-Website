"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, SolidTabs, crmPrimaryBtn, crmSecondaryBtn, panel, tx } from "@/components/admin/center-crm/screens/ui"

type Tab = "all" | "awaiting" | "paid" | "hold" | "adjustments" | "refunds"

type Row = {
  id: string
  programme: string
  group: string
  dates: string
  count: string
  amount: string
  status: string
  note: string
  tab: Tab
}

const ROWS: Row[] = [
  { id: "A", programme: "Watercolour Wonders", group: "Group A", dates: "6 Sep 2026 – 25 Oct 2026", count: "6 paid ClassZ enrolments", amount: "HK$4,800", status: "Awaiting completion", note: "After the last actual lesson", tab: "awaiting" },
  { id: "B", programme: "Watercolour Wonders", group: "Group B", dates: "21 Aug 2026 – 23 Oct 2026", count: "4 paid ClassZ enrolments", amount: "HK$560", status: "On hold", note: "After replacement / case resolution", tab: "hold" },
  { id: "W0", programme: "Watercolour Wonders", group: "Group W0", dates: "28 Jun 2026 – 30 Aug 2026", count: "5 paid ClassZ enrolments", amount: "HK$4,000", status: "Paid", note: "Paid · 4 Sep 2026", tab: "paid" },
  { id: "D", programme: "Maths & Words", group: "Group D", dates: "6 Sep 2026 – 25 Oct 2026", count: "5 paid ClassZ enrolments", amount: "HK$6,000", status: "Awaiting completion", note: "Expected by 1 Nov 2026", tab: "awaiting" },
  { id: "E", programme: "Maths & Words", group: "Group E", dates: "15 Nov 2026 – 17 Jan 2027", count: "6 paid ClassZ enrolments", amount: "HK$7,200", status: "Awaiting completion", note: "By 24 Jan 2027", tab: "awaiting" },
  { id: "D0", programme: "Maths & Words", group: "Group D0", dates: "28 Jun 2026 – 30 Aug 2026", count: "5 paid ClassZ enrolments", amount: "HK$6,000", status: "Paid", note: "Paid · 4 Sep 2026", tab: "paid" },
  { id: "F", programme: "Junior Ceramics", group: "Group F", dates: "25 Oct 2026 – 15 Nov 2026", count: "1 paid ClassZ enrolments", amount: "HK$400", status: "Awaiting completion", note: "By 22 Nov 2026", tab: "awaiting" },
  { id: "G", programme: "Junior Ceramics", group: "Group G", dates: "29 Nov 2026 – 20 Dec 2026", count: "0 paid ClassZ enrolments", amount: "HK$0", status: "No bookings", note: "No payout yet", tab: "all" },
  { id: "C", programme: "Junior Ceramics", group: "Group C", dates: "18 Aug 2026 – 20 Oct 2026", count: "6 paid ClassZ enrolments", amount: "HK$2,396", status: "Under review", note: "After HK$4 late-feedback deduction", tab: "adjustments" },
]

const PARENTS = [
  ["Oscar Chan", "Emily Chan · ClassZ linked", "HK$440 · Paid", "Paid on 25 Aug 2026 · 10:30", "HK$396 to centre", "HK$4 late-feedback deduction"],
  ["Mia Wong", "Marcus Wong · ClassZ linked", "HK$440 · Paid", "Paid on 25 Aug 2026 · 10:30", "HK$400 to centre", "No centre deduction"],
  ["Noah Lee", "Grace Lee · ClassZ linked", "HK$440 · Paid", "Paid on 25 Aug 2026 · 10:30", "HK$400 to centre", "No centre deduction"],
  ["Ethan Ho", "Sophie Ho · ClassZ linked", "HK$440 · Paid", "Paid on 25 Aug 2026 · 10:30", "HK$400 to centre", "No centre deduction"],
  ["Lily Yip", "Rachel Yip · ClassZ linked", "HK$440 · Paid", "Paid on 25 Aug 2026 · 10:30", "HK$400 to centre", "No centre deduction"],
  ["Chloe Cheung", "Vanessa Cheung · ClassZ linked", "HK$440 · Paid", "Paid on 25 Aug 2026 · 10:30", "HK$400 to centre", "No centre deduction"],
]

export function PaymentsScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const params = useSearchParams()
  const initial = params.get("view") === "evidence" ? "evidence" : params.get("view") === "dates" ? "dates" : "list"
  const [view, setView] = useState<"list" | "dates" | "detail" | "evidence">(initial)
  const [tab, setTab] = useState<Tab>("all")
  const [groupId, setGroupId] = useState("C")
  const payout = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/settings?view=payout` : "/admin/center-crm/setup")
  const schedule = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/schedule` : "/admin/center-crm/setup")

  const tabs = [
    { id: "all", label: tx(zh, "All", "全部") },
    { id: "awaiting", label: tx(zh, "Awaiting completion", "待完成") },
    { id: "paid", label: tx(zh, "Paid", "已付") },
    { id: "hold", label: tx(zh, "On hold", "暫停") },
    { id: "adjustments", label: tx(zh, "Adjustments", "調整") },
    { id: "refunds", label: tx(zh, "Refunds", "退款") },
  ]

  if (view === "evidence") {
    return <Evidence zh={zh} onBack={() => { setGroupId("C"); setView("detail") }} />
  }

  if (view === "detail") {
    const row = ROWS.find((item) => item.id === groupId) || ROWS[8]
    const detailed = row.id === "C"
    return (
      <CrmScreen>
        <CrmTitle
          title={tx(zh, "Schedule payment breakdown", "檔期付款明細")}
          subtitle={tx(zh, "All figures reconcile to the ClassZ payments ledger for this schedule.", "所有數字與這檔期的 ClassZ 付款紀錄對帳。")}
        />
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Payout overview", "撥款概覽")}</h2>
          <p className="mt-2 text-[20px] font-[590] leading-[26px]">{row.programme}</p>
          <div className="mt-3 grid gap-2 text-[14px] leading-5 sm:grid-cols-3">
            <p>{row.group}</p>
            <p>{row.status}</p>
            <p>{detailed ? tx(zh, "After case resolution", "個案解決後") : row.note}</p>
          </div>
          {detailed ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Amount k={tx(zh, "Parents paid", "家長已付")} v="HK$2,640" />
              <Amount k={tx(zh, "ClassZ platform fee", "ClassZ 平台費")} v="HK$240" />
              <Amount k={tx(zh, "Late-feedback deduction", "遲交回饋扣款")} v="HK$4" />
              <Amount k={tx(zh, "Net centre payout", "中心淨撥款")} v="HK$2,396" />
            </div>
          ) : (
            <p className="mt-4 text-[20px] font-[590]">{row.amount}</p>
          )}
          <p className="mt-4 text-[14px] leading-5">
            {detailed
              ? tx(zh, "Final lesson completed 20 Oct. Standard ClassZ review; no action is required unless ClassZ explicitly requests information.", "最後一堂已於 10 月 20 日完成。此為標準 ClassZ 審核；除非 ClassZ 明確要求資料，否則無需行動。")
              : row.note}
          </p>
          {detailed ? (
            <p className="mt-2 text-[12px] leading-4 text-[#5b716d]">
              {tx(zh, "Parents paid = ClassZ platform fee + centre deduction + net centre payout. Fees and deductions are shown separately.", "家長已付 = ClassZ 平台費 + 中心扣款 + 中心淨撥款。費用與扣款分開顯示。")}
            </p>
          ) : null}
        </section>
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Receiving account", "收款帳戶")}</h2>
          <p className="mt-2 text-[14px] font-[590] leading-5">HSBC · ···· 6782</p>
          <p className="mt-1 text-[12px] leading-4 text-[#5b716d]">{tx(zh, "Destination recorded for this schedule payout.", "此檔期撥款記錄的收款目的地。")}</p>
          <Link href={payout} className={`${crmSecondaryBtn} mt-4`}>{tx(zh, "Payout account settings", "撥款帳戶設定")}</Link>
        </section>
        {detailed ? (
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Parent payments", "家長付款")}</h2>
            <ul className="mt-3 flex flex-col gap-3">
              {PARENTS.map((person) => (
                <li key={person[0]} className="grid items-center gap-3 rounded-[16px] bg-[#f7fbfa] px-3 py-3 sm:grid-cols-[1.4fr_1fr_1fr_auto]">
                  <span>
                    <span className="block text-[14px] font-[590] leading-5">{person[0]}</span>
                    <span className="block text-[12px] leading-4 text-[#5b716d]">{person[1]}</span>
                  </span>
                  <span>
                    <span className="block text-[14px] leading-5">{person[2]}</span>
                    <span className="block text-[12px] leading-4 text-[#5b716d]">{person[3]}</span>
                  </span>
                  <span>
                    <span className="block text-[14px] leading-5">{person[4]}</span>
                    <span className="block text-[12px] leading-4 text-[#5b716d]">{person[5]}</span>
                  </span>
                  <span className="text-[12px] font-[510] text-[#5b716d]">{tx(zh, "Payment details", "付款詳情")}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <button type="button" className={crmSecondaryBtn} onClick={() => setView("list")}>{tx(zh, "All programme payments", "全部課程付款")}</button>
          <button type="button" className={crmSecondaryBtn} onClick={() => setView("dates")}>{tx(zh, "Payout dates", "撥款日期")}</button>
          <Link href={schedule} className={crmSecondaryBtn}>{tx(zh, "View replacement case", "查看補堂個案")}</Link>
        </div>
      </CrmScreen>
    )
  }

  const dates = view === "dates"
  const visible = ROWS.filter((row) => tab === "all" || row.tab === tab)
  const altSummary = dates || tab === "adjustments" || tab === "refunds"
  const programmes = [...new Set(visible.map((row) => row.programme))]

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, dates ? "Payout dates" : "Payments", dates ? "撥款日期" : "付款")}
        subtitle={tx(zh, "Programme → schedule → parent payments. Amounts below include ClassZ transactions only.", "課程 → 檔期 → 家長付款。以下金額只包括 ClassZ 交易。")}
      />
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "ClassZ payment summary", "ClassZ 付款摘要")}</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          <Amount k={tx(zh, "Net earnings to date", "至今淨收入")} v={altSummary ? "HK$38,596" : "HK$36,396"} />
          <Amount k={tx(zh, "Paid to centre", "已付予中心")} v={altSummary ? "HK$11,000" : "HK$10,000"} />
          <Amount k={tx(zh, "Awaiting payout", "待撥款")} v={altSummary ? "HK$27,596" : "HK$26,396"} />
        </div>
      </section>
      <SolidTabs items={tabs} value={tab} onChange={(id) => setTab(id as Tab)} />
      {tab === "refunds" ? (
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "No refunds payments", "沒有退款付款")}</h2>
          <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">
            {tx(zh, "No matching payment records for this centre. Refunds are shown separately from cancelled payout instructions.", "此中心沒有相符的付款紀錄。退款與已取消的撥款指示分開顯示。")}
          </p>
        </section>
      ) : (
        programmes.map((programme) => (
          <section key={programme} className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{programme}</h2>
            <ul className="mt-3 flex flex-col gap-4">
              {visible.filter((row) => row.programme === programme).map((row) => (
                <li key={row.id} className="grid items-center gap-3 lg:grid-cols-[1.3fr_0.7fr_1fr_auto]">
                  <span>
                    <span className="block text-[14px] font-[590] leading-5">{row.group} · {row.dates}</span>
                    <span className="block text-[12px] leading-4 text-[#5b716d]">{row.count}</span>
                  </span>
                  <span>
                    <span className="block text-[14px] font-[590] leading-5">{row.amount}</span>
                    <span className="block text-[12px] leading-4 text-[#5b716d]">{row.id === "C" ? row.note : tx(zh, "Net amount to centre", "付予中心的淨額")}</span>
                  </span>
                  <span>
                    <span className="block text-[14px] leading-5">{row.status}</span>
                    <span className="block text-[12px] leading-4 text-[#5b716d]">{row.id === "C" ? tx(zh, "After case resolution", "個案解決後") : row.note}</span>
                  </span>
                  <button type="button" className={crmSecondaryBtn} onClick={() => { setGroupId(row.id); setView("detail") }}>
                    {tx(zh, "View breakdown", "查看明細")}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "When will ClassZ pay?", "ClassZ 何時付款？")}</h2>
        <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">
          {tx(zh, "ClassZ pays within 7 days of the last actual lesson for all children, or case resolution if later. Open replacements, refunds and disputes hold payout. Bank arrival follows the transfer provider’s standard schedule.", "ClassZ 會在全部學員最後一堂實際課堂後 7 日內付款；如個案較遲解決，則以解決日為準。未完成的補堂、退款與爭議會暫停撥款。銀行到帳時間依轉帳機構的標準時間表。")}
        </p>
      </section>
      {dates ? null : (
        <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setView("dates")}>
          {tx(zh, "View payout dates", "查看撥款日期")}
        </button>
      )}
    </CrmScreen>
  )
}

function Amount({ k, v }: { k: string; v: string }) {
  return (
    <p>
      <span className="block text-[12px] font-[510] leading-4 text-[#5b716d]">{k}</span>
      <span className="mt-1 block text-[20px] font-[590] leading-[26px]">{v}</span>
    </p>
  )
}

function Evidence({ zh, onBack }: { zh: boolean; onBack: () => void }) {
  const [file, setFile] = useState("")
  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Attendance evidence requested", "需要出席證明")}
        subtitle={tx(zh, "ClassZ CS case CZ-20491 · Junior Ceramics · Group C", "ClassZ CS 個案 CZ-20491 · Junior Ceramics · Group C")}
      />
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "What ClassZ needs", "ClassZ 需要的資料")}</h2>
        <p className="mt-3 text-[16px] font-[590] leading-[22px]">Oscar Chan · Lesson 10 · 20 Oct 2026</p>
        <p className="mt-2 text-[14px] leading-5">
          {tx(zh, "Upload a JPG of the attendance register for this lesson so ClassZ can review the recorded attendance. No attendance editing is required. This is an explicit CS request, separate from ordinary payout review.", "請上傳這一堂出席紀錄的 JPG，讓 ClassZ 核對已記錄的出席。無需修改出席。這是客戶服務的明確要求，與一般撥款審核分開。")}
        </p>
        <p className="mt-3 text-[14px] font-[590] leading-5">
          {tx(zh, "Due 27 Oct 2026 · One JPG, maximum 2 MB. The schedule payout remains on hold while this case is unresolved.", "2026 年 10 月 27 日到期 · 一張 JPG，最大 2 MB。個案未解決前，此檔期撥款維持暫停。")}
        </p>
        <p className="mt-4 text-[14px] leading-5">{tx(zh, "Attendance register", "出席紀錄")}</p>
        <p className="mt-2 rounded-[14px] bg-[#f1f1f1] px-4 py-3 text-[14px] leading-5 text-[#5b716d]">{file || tx(zh, "No file selected", "尚未選擇檔案")}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <label className={`${crmSecondaryBtn} cursor-pointer`}>
            {tx(zh, "Upload / replace JPG", "上傳／更換 JPG")}
            <input
              type="file"
              accept="image/jpeg,.jpg,.jpeg"
              className="sr-only"
              onChange={(event) => {
                const next = event.target.files?.[0]
                if (!next) return
                const jpeg = next.type === "image/jpeg" || /\.jpe?g$/i.test(next.name)
                if (!jpeg || next.size > 2 * 1024 * 1024) return
                setFile(next.name)
              }}
            />
          </label>
          <button type="button" className={crmSecondaryBtn} onClick={() => setFile("")}>{tx(zh, "Remove file", "移除檔案")}</button>
        </div>
      </section>
      <button type="button" className={`${crmPrimaryBtn} w-fit`} disabled={!file}>{tx(zh, "Submit evidence to ClassZ", "提交證明給 ClassZ")}</button>
      <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={onBack}>{tx(zh, "← Payout details", "← 撥款詳情")}</button>
    </CrmScreen>
  )
}
