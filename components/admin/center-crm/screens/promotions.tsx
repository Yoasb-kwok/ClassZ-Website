"use client"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { Bars, CrmScreen, CrmTitle, crmPrimaryBtn, crmSecondaryBtn, fieldClass, metricCard, panel, tx } from "@/components/admin/center-crm/screens/ui"

const TIERS = [
  { id: "boost", name: "Boost", price: "HK$99 / 14 days", place: "Programme rank", summary: "Improve programme rank" },
  { id: "featured", name: "Featured Top", price: "HK$299 / 14 days", place: "Higher programme priority", summary: "Higher programme priority" },
  { id: "golden", name: "Golden Top", price: "HK$799 / 14 days", place: "Programme + centre priority", summary: "Highest programme and centre priority" },
]

export function PromotionsScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const [buying, setBuying] = useState(false)
  const [tier, setTier] = useState("featured")
  const selected = TIERS.find((item) => item.id === tier) || TIERS[1]

  if (buying) {
    return (
      <CrmScreen>
        <CrmTitle
          title={tx(zh, "Purchase marketplace promotion", "購買市集推廣")}
          subtitle={tx(zh, "Choose a published programme and a 14-day tier.", "選擇已刊登的課程及 14 日檔級。")}
          action={<button type="button" className={crmSecondaryBtn} onClick={() => setBuying(false)}>{tx(zh, "Cancel", "取消")}</button>}
        />
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Programme", "課程")}</h2>
          <p className="mt-2 text-[12px] leading-4 text-[#5b716d]">{tx(zh, "Published programme", "已刊登課程")}</p>
          <input className={`${fieldClass} mt-2`} readOnly value="Watercolour Wonders" />
        </section>
        <div className="grid gap-4 lg:grid-cols-3">
          {TIERS.map((item) => (
            <section key={item.id} className={panel}>
              <h2 className="text-[16px] font-[590] leading-[22px]">{item.name}</h2>
              <p className="mt-2 text-[20px] font-[590] leading-[26px]">{item.price}</p>
              <p className="mt-1 text-[14px] leading-5 text-[#5b716d]">{item.summary}</p>
              <button type="button" className={`${crmSecondaryBtn} mt-4 w-full`} onClick={() => setTier(item.id)}>
                {tx(zh, tier === item.id ? "Selected" : "Select", tier === item.id ? "已選" : "選擇")}
              </button>
            </section>
          ))}
        </div>
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Order summary", "訂單摘要")}</h2>
          <dl className="mt-3 grid gap-2 text-[14px] leading-5 sm:grid-cols-[160px_1fr]">
            <dt className="text-[#5b716d]">{tx(zh, "Programme", "課程")}</dt><dd>Watercolour Wonders</dd>
            <dt className="text-[#5b716d]">{tx(zh, "Promotion", "推廣")}</dt><dd>{selected.name}</dd>
            <dt className="text-[#5b716d]">{tx(zh, "Total", "總額")}</dt><dd>{selected.price.split(" / ")[0]}</dd>
            <dt className="text-[#5b716d]">{tx(zh, "Placement", "位置")}</dt><dd>{selected.summary}</dd>
          </dl>
          <p className="mt-3 text-[12px] leading-4 text-[#5b716d]">
            {tx(zh, "14 calendar days, starting after payment. Higher tiers rank first; the later purchase ranks higher within the same tier. Golden Top also prioritises the centre in Centre browse.", "付款後起計 14 個曆日。較高檔級優先；同一檔級較後購買者排名較前。Golden Top 亦會在中心瀏覽中優先顯示中心。")}
          </p>
          <button type="button" className={`${crmPrimaryBtn} mt-4`}>{tx(zh, "Review purchase", "覆核購買")}</button>
        </section>
      </CrmScreen>
    )
  }

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Promotions", "推廣")}
        subtitle={tx(zh, "Marketplace promotion performance across programmes and centres", "課程與中心的市集推廣表現")}
        action={<button type="button" className={crmPrimaryBtn} onClick={() => setBuying(true)}>{tx(zh, "Buy promotion", "購買推廣")}</button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat k={tx(zh, "Impressions", "曝光")} v="12,480" d="+24.2%" />
        <Stat k={tx(zh, "Programme views", "課程瀏覽")} v="342" d="+16.8%" />
        <Stat k={tx(zh, "Parent messages", "家長訊息")} v="28" d={tx(zh, "+7 this period", "本期 +7")} />
        <Stat k={tx(zh, "Enrolments", "報名")} v="9" d="HK$88.78" />
      </div>
      <section className={`${panel} flex flex-wrap items-center gap-3`}>
        <div className="min-w-0 flex-1">
          <h2 className="text-[18px] font-[590] leading-6">Golden Top · Watercolour Wonders</h2>
          <p className="text-[14px] leading-5 text-[#5b716d]">Watercolour Wonders</p>
        </div>
        <span className="text-[12px] font-[510] text-[#c47b12]">{tx(zh, "3 days remaining", "尚餘 3 日")}</span>
        <button type="button" className={crmPrimaryBtn} onClick={() => { setTier("golden"); setBuying(true) }}>{tx(zh, "Renew", "續期")}</button>
      </section>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_320px]">
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Promotion performance", "推廣表現")}</h2>
          <div className="mt-4">
            <Bars heights={[42, 64, 85, 112, 142, 168]} barClass="w-[46px] rounded-[5px]" />
            <div className="mt-2 flex justify-between text-[12px] text-[#5b716d]">
              {["May", "Jun", "Jul", "Aug", "Sep", "Oct"].map((month) => <span key={month}>{month}</span>)}
            </div>
          </div>
        </section>
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Available tiers", "可選檔級")}</h2>
          <ul className="mt-3 flex flex-col gap-4 text-[14px] leading-5">
            <li className="flex justify-between gap-3"><span><span className="block font-[590]">Boost</span><span className="text-[12px] text-[#5b716d]">HK$99 / 14 days · {tx(zh, "Programme rank", "課程排名")}</span></span><span className="text-[12px]">{tx(zh, "Available", "可購買")}</span></li>
            <li className="flex justify-between gap-3"><span><span className="block font-[590]">Featured Top</span><span className="text-[12px] text-[#5b716d]">HK$299 / 14 days · {tx(zh, "Higher programme rank", "較高課程排名")}</span></span><span className="text-[12px]">{tx(zh, "Available", "可購買")}</span></li>
            <li className="flex justify-between gap-3"><span><span className="block font-[590]">Golden Top</span><span className="text-[12px] text-[#5b716d]">HK$799 / 14 days · {tx(zh, "Programme + centre priority", "課程及中心優先")}</span></span><span className="text-[12px] text-[#c47b12]">{tx(zh, "Best visibility", "曝光最佳")}</span></li>
          </ul>
        </section>
      </div>
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Ranking rule", "排名規則")}</h2>
        <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">
          {tx(zh, "Higher promotion tiers rank first. Within the same tier, the later purchase ranks higher. Golden Top also prioritises the centre in Centre browse.", "較高推廣檔級優先。同一檔級內，較後購買者排名較前。Golden Top 亦會在中心瀏覽中優先顯示中心。")}
        </p>
      </section>
    </CrmScreen>
  )
}

function Stat({ k, v, d }: { k: string; v: string; d: string }) {
  return (
    <section className={metricCard}>
      <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">{k}</p>
      <p className="text-[28px] font-[590] leading-[34px]">{v}</p>
      <p className="text-[12px] font-[510] leading-4 text-[#0abab5]">{d}</p>
    </section>
  )
}
