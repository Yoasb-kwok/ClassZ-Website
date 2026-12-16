"use client"

import { useLanguage } from "@/components/language-provider"
import { CrmScreen, CrmTitle, crmPrimaryBtn, crmSecondaryBtn, noRecords, panel, tx } from "@/components/admin/center-crm/screens/ui"

const GUIDES = ["Getting started", "Classes & families", "Payments & policy"]

export function HelpScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const guideZh = ["開始使用", "課堂與家庭", "付款與政策"]
  return (
    <CrmScreen>
      <CrmTitle title={tx(zh, "Help & Support", "說明與支援")} subtitle={tx(zh, "Guides, policies and ClassZ case support.", "指南、政策及 ClassZ 個案支援。")} />
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Quick guides", "快速指南")}</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {GUIDES.map((guide, index) => (
            <li key={guide} className="flex items-center gap-3">
              <span className="flex-1 text-[16px] font-[590] leading-[22px]">{zh ? guideZh[index] : guide}</span>
              <button type="button" className={crmSecondaryBtn}>{tx(zh, "View guide", "查看指南")}</button>
            </li>
          ))}
        </ul>
      </section>
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Service cases", "服務個案")}</h2>
        <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">{noRecords(zh)}</p>
      </section>
      <button type="button" className={`${crmPrimaryBtn} w-full`}>{tx(zh, "Contact ClassZ", "聯絡 ClassZ")}</button>
    </CrmScreen>
  )
}
