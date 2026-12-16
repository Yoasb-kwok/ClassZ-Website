"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, SolidTabs, crmPrimaryBtn, crmSecondaryBtn, dash, noPayout, panel, tx } from "@/components/admin/center-crm/screens/ui"

type Tab = "all" | "awaiting" | "paid" | "hold" | "adjustments" | "refunds"

export function PaymentsScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const params = useSearchParams()
  const initial = params.get("view") === "evidence" ? "evidence" : params.get("view") === "dates" ? "dates" : params.get("view") === "detail" ? "detail" : "list"
  const [view, setView] = useState<"list" | "dates" | "detail" | "evidence">(initial)
  const [tab, setTab] = useState<Tab>("all")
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

  if (view === "evidence") return <Evidence zh={zh} onBack={() => setView("detail")} />

  if (view === "detail") {
    return (
      <CrmScreen>
        <CrmTitle
          title={tx(zh, "Schedule payment breakdown", "檔期付款明細")}
          subtitle={tx(zh, "All figures reconcile to the ClassZ payments ledger for this schedule.", "所有數字與這檔期的 ClassZ 付款紀錄對帳。")}
        />
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Payout overview", "撥款概覽")}</h2>
          <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">{noPayout(zh)}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Amount k={tx(zh, "Parents paid", "家長已付")} v={dash} />
            <Amount k={tx(zh, "ClassZ platform fee", "ClassZ 平台費")} v={dash} />
            <Amount k={tx(zh, "Late-feedback deduction", "遲交回饋扣款")} v={dash} />
            <Amount k={tx(zh, "Net centre payout", "中心淨撥款")} v={dash} />
          </div>
        </section>
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Receiving account", "收款帳戶")}</h2>
          <p className="mt-2 text-[14px] font-[590] leading-5">{dash}</p>
          <p className="mt-1 text-[12px] leading-4 text-[#5b716d]">{tx(zh, "Destination recorded for this schedule payout.", "此檔期撥款記錄的收款目的地。")}</p>
          <Link href={payout} className={`${crmSecondaryBtn} mt-4`}>{tx(zh, "Payout account settings", "撥款帳戶設定")}</Link>
        </section>
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Parent payments", "家長付款")}</h2>
          <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">{noPayout(zh)}</p>
        </section>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={crmSecondaryBtn} onClick={() => setView("list")}>{tx(zh, "All programme payments", "全部課程付款")}</button>
          <button type="button" className={crmSecondaryBtn} onClick={() => setView("dates")}>{tx(zh, "Payout dates", "撥款日期")}</button>
          <Link href={schedule} className={crmSecondaryBtn}>{tx(zh, "View replacement case", "查看補堂個案")}</Link>
        </div>
      </CrmScreen>
    )
  }

  const dates = view === "dates"
  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, dates ? "Payout dates" : "Payments", dates ? "撥款日期" : "付款")}
        subtitle={tx(zh, "Programme → schedule → parent payments. Amounts below include ClassZ transactions only.", "課程 → 檔期 → 家長付款。以下金額只包括 ClassZ 交易。")}
      />
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "ClassZ payment summary", "ClassZ 付款摘要")}</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          <Amount k={tx(zh, "Net earnings to date", "至今淨收入")} v={dash} />
          <Amount k={tx(zh, "Paid to centre", "已付予中心")} v={dash} />
          <Amount k={tx(zh, "Awaiting payout", "待撥款")} v={dash} />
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
        <section className={panel}>
          <p className="text-[14px] leading-5 text-[#5b716d]">{noPayout(zh)}</p>
          <p className="mt-2 text-[12px] leading-4 text-[#5b716d]">{tx(zh, "Payout dates appear after a group is completed", "撥款日期會在小組完成後出現")}</p>
        </section>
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
        subtitle={noPayout(zh)}
      />
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "What ClassZ needs", "ClassZ 需要的資料")}</h2>
        <p className="mt-3 text-[16px] font-[590] leading-[22px]">{dash}</p>
        <p className="mt-4 text-[14px] leading-5">{tx(zh, "Attendance register", "出席紀錄")}</p>
        <p className="text-[12px] leading-4 text-[#5b716d]">{tx(zh, "JPG only · Maximum 2 MB per file", "只限 JPG · 每份最大 2 MB")}</p>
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
