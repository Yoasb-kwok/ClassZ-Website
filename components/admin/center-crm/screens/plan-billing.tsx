"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, crmPrimaryBtn, crmSecondaryBtn, panel, tx } from "@/components/admin/center-crm/screens/ui"

const HISTORY = [
  ["October marketplace statement", "25 Oct 2026 · Marketplace statement", "HK$18,492", "Open"],
  ["Golden Top · Watercolour", "18 Oct 2026 · Advertising purchase", "HK$799", "Paid"],
  ["Featured Top · Maths & Words", "10 Oct 2026 · Advertising purchase", "HK$299", "Paid"],
  ["September marketplace statement", "30 Sep 2026 · Marketplace statement", "HK$16,840", "Paid"],
  ["Boost · Junior Ceramics", "15 Sep 2026 · Advertising purchase", "HK$99", "Paid"],
  ["August marketplace statement", "31 Aug 2026 · Marketplace statement", "HK$14,600", "Paid"],
]

export function PlanBillingScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const help = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/help` : "/admin/center-crm/setup")

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Plan & Billing", "方案與帳單")}
        subtitle={tx(zh, "Centre commercial arrangement and marketplace billing", "中心商業安排與市集帳單")}
        action={<Link href={help} className={crmPrimaryBtn}>{tx(zh, "Contact ClassZ", "聯絡 ClassZ")}</Link>}
      />
      <section className={panel}>
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Feedback-providing centre", "提供回饋的中心")}</h2>
          <span className="text-[12px] font-[510] text-[#5b716d]">{tx(zh, "Locked by ClassZ", "由 ClassZ 鎖定")}</span>
        </div>
        <p className="mt-1 text-[12px] leading-4 text-[#5b716d]">{tx(zh, "Assigned during onboarding · mutually exclusive with CRM-only classification", "於加入時指定 · 與只使用 CRM 的分類互斥")}</p>
        <p className="mt-3 text-[14px] leading-5">
          {tx(zh, "Classification changes require a ClassZ request and review. Parent-facing marketplace displays only Feedback ✓; CRM-only centres show no badge.", "更改分類需要向 ClassZ 提出並經審核。家長看到的市集只顯示 Feedback ✓；只使用 CRM 的中心不會顯示徽章。")}
        </p>
      </section>
      <div className="grid gap-4 xl:grid-cols-2">
        <section className={panel}>
          <div className="flex items-center gap-3">
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Feedback-providing", "提供回饋")}</h2>
            <span className="rounded-full bg-[#cfece5] px-3 py-1 text-[12px] font-[510]">{tx(zh, "Current", "目前")}</span>
          </div>
          <p className="mt-3 text-[14px] leading-5">{tx(zh, "Programme marketplace price includes the commercial arrangement under the agreed Terms and Conditions.", "課程市集價格已包括同意條款下的商業安排。")}</p>
          <dl className="mt-4 flex flex-col gap-3 text-[14px] leading-5">
            <div><dt className="text-[12px] text-[#5b716d]">{tx(zh, "Basis", "基準")}</dt><dd>{tx(zh, "10% of programme net price after discounts", "折扣後課程淨價的 10%")}</dd></div>
            <div><dt className="text-[12px] text-[#5b716d]">{tx(zh, "Excluded from calculation", "不計入計算")}</dt><dd>{tx(zh, "ClassZ platform fee", "ClassZ 平台費")}</dd></div>
            <div><dt className="text-[12px] text-[#5b716d]">{tx(zh, "Processing", "處理")}</dt><dd>{tx(zh, "Payment-processing charges absorbed by ClassZ", "付款處理費由 ClassZ 承擔")}</dd></div>
            <div><dt className="text-[12px] text-[#5b716d]">{tx(zh, "Record deadline", "紀錄期限")}</dt><dd>{tx(zh, "7 days after each class", "每堂課後 7 日")}</dd></div>
          </dl>
        </section>
        <section className={panel}>
          <div className="flex items-center gap-3">
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "CRM-only", "只使用 CRM")}</h2>
            <span className="rounded-full bg-[#f1f1f1] px-3 py-1 text-[12px] font-[510] text-[#5b716d]">{tx(zh, "Not active", "未啟用")}</span>
          </div>
          <p className="mt-3 text-[14px] leading-5">{tx(zh, "For centres using ClassZ CRM without the feedback-providing arrangement. It is centre-level and mutually exclusive.", "給使用 ClassZ CRM、但沒有提供回饋安排的中心。以中心為單位，並且互斥。")}</p>
          <dl className="mt-4 flex flex-col gap-3 text-[14px] leading-5">
            <div><dt className="text-[12px] text-[#5b716d]">{tx(zh, "Commercial basis", "商業基準")}</dt><dd>{tx(zh, "10% of programme net price for ClassZ marketplace transactions.", "ClassZ 市集交易的課程淨價 10%。")}</dd></div>
            <div><dt className="text-[12px] text-[#5b716d]">{tx(zh, "Parent badge", "家長徽章")}</dt><dd>{tx(zh, "No badge is shown.", "不顯示徽章。")}</dd></div>
          </dl>
          <button type="button" className={`${crmSecondaryBtn} mt-4`}>{tx(zh, "Request classification review", "要求覆核分類")}</button>
        </section>
      </div>
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Billing history · All records", "帳單紀錄 · 全部")}</h2>
        <p className="mt-1 text-[14px] leading-5 text-[#5b716d]">{tx(zh, "Statements and advertising purchases are listed separately below. Select any record for dates, amounts and its payment status.", "結單與廣告購買分開列出。選擇任何紀錄以查看日期、金額及付款狀態。")}</p>
        <ul className="mt-4 flex flex-col gap-4">
          {HISTORY.map((row) => (
            <li key={row[0]} className="grid items-center gap-3 lg:grid-cols-[1fr_auto_auto_auto]">
              <span>
                <span className="block text-[14px] font-[590] leading-5">{row[0]}</span>
                <span className="block text-[12px] leading-4 text-[#5b716d]">{row[1]}</span>
              </span>
              <span className="text-[14px] font-[590]">{row[2]}</span>
              <span className="rounded-full bg-[#f1f1f1] px-3 py-1 text-center text-[12px] font-[510]">{row[3]}</span>
              <button type="button" className={crmSecondaryBtn}>{tx(zh, "View detail", "查看詳情")}</button>
            </li>
          ))}
        </ul>
      </section>
    </CrmScreen>
  )
}
