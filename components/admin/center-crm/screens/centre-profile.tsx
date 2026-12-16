"use client"

import Link from "next/link"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, Field, PhotoGallery, crmPrimaryBtn, crmSecondaryBtn, fieldClass, panel, tx } from "@/components/admin/center-crm/screens/ui"

type View = "profile" | "edit" | "preview"

export function CentreProfileScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const [view, setView] = useState<View>("profile")
  const payout = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/settings?view=payout` : "/admin/center-crm/setup")
  const help = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/help` : "/admin/center-crm/setup")
  const programmes = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/programs` : "/admin/center-crm/setup")

  if (view === "edit") {
    return (
      <CrmScreen>
        <CrmTitle title={tx(zh, "Edit centre profile", "編輯中心資料")} subtitle={tx(zh, "Update parent-facing marketplace information. Commercial classification remains locked by ClassZ.", "更新家長看到的市集資料。商業分類仍由 ClassZ 鎖定。")} />
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_320px]">
          <section className={`${panel} flex flex-col gap-4`}>
            <Field label={tx(zh, "Centre name", "中心名稱")}><input className={fieldClass} defaultValue="AAA Art Centre" /></Field>
            <Field label={tx(zh, "Marketplace summary", "市集摘要")}><input className={fieldClass} defaultValue="Creative classes for children aged 4–12" /></Field>
            <Field label={tx(zh, "Phone", "電話")}><input className={fieldClass} defaultValue="+852 2345 6789" /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={tx(zh, "Email", "電郵")}><input className={fieldClass} defaultValue="hello@aaaartcentre.hk" /></Field>
              <Field label={tx(zh, "Website", "網站")}><input className={fieldClass} defaultValue="aaaartcentre.hk" /></Field>
            </div>
            <Field label={tx(zh, "Opening hours", "營業時間")}><input className={fieldClass} defaultValue="Mon–Sun · 09:00–19:00" /></Field>
            <Field label={tx(zh, "Address", "地址")}><input className={fieldClass} defaultValue="12 Queen’s Road Central, Hong Kong" /></Field>
          </section>
          <aside className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "What saving does", "儲存會做什麼")}</h2>
            <p className="mt-2 text-[14px] leading-5">{tx(zh, "Updates the Centre browse listing and the centre details shown before programme checkout.", "更新中心瀏覽列表，以及課程結帳前顯示的中心資料。")}</p>
            <div className="mt-4 rounded-[16px] border border-[#f3e2b8] p-3">
              <p className="text-[14px] font-[590] text-[#c47b12]">{tx(zh, "Locked information", "已鎖定資料")}</p>
              <p className="mt-1 text-[14px] leading-5">{tx(zh, "Feedback/CRM classification and review status can only be changed through ClassZ support.", "回饋／CRM 分類及審核狀態只能透過 ClassZ 支援更改。")}</p>
            </div>
          </aside>
        </div>
        <section className={panel}><PhotoGallery zh={zh} /></section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button type="button" className={crmSecondaryBtn} onClick={() => setView("profile")}>{tx(zh, "Back to profile", "返回資料")}</button>
          <button type="button" className={crmPrimaryBtn} onClick={() => setView("profile")}>{tx(zh, "Save profile", "儲存資料")}</button>
        </div>
      </CrmScreen>
    )
  }

  if (view === "preview") {
    return (
      <CrmScreen>
        <CrmTitle
          title={tx(zh, "Marketplace Preview", "市集預覽")}
          subtitle={tx(zh, "Parent-facing preview of your published centre listing", "已刊登中心列表的家長預覽")}
          action={
            <div className="flex gap-2">
              <button type="button" className={crmSecondaryBtn} onClick={() => setView("profile")}>{tx(zh, "Back to Centre Profile", "返回中心資料")}</button>
              <button type="button" className={crmPrimaryBtn} onClick={() => setView("edit")}>{tx(zh, "Edit profile", "編輯資料")}</button>
            </div>
          }
        />
        <section className={`${panel} flex flex-wrap items-center gap-3`}>
          <div className="min-w-0 flex-1">
            <h2 className="text-[20px] font-[590] leading-[26px]">AAA Art Centre</h2>
            <p className="text-[14px] leading-5 text-[#5b716d]">{tx(zh, "Central branch · Public listing live", "中環分店 · 公開列表已上線")}</p>
          </div>
          <span className="text-[14px] text-[#0abab5]">Feedback ✓</span>
          <span className="rounded-full bg-[#cfece5] px-3 py-1 text-[12px] font-[510]">{tx(zh, "Verified", "已驗證")}</span>
        </section>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_320px]">
          <div className="flex flex-col gap-4">
            <section className={panel}>
              <div className="h-[180px] rounded-[18px] bg-gradient-to-br from-[#e7f6f4] to-[#f3f0fb]" />
              <h2 className="mt-4 text-[20px] font-[590]">AAA Art Centre</h2>
              <p className="mt-2 text-[14px] leading-5">{tx(zh, "Children’s visual art classes designed around confident creative exploration.", "以自信創作探索為核心的兒童視覺藝術課。")}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-[12px] font-[510]">
                <span className="rounded-full bg-[#f1f1f1] px-3 py-1">Visual Arts</span>
                <span className="rounded-full bg-[#f1f1f1] px-3 py-1">{tx(zh, "Ages 4–12", "4–12 歲")}</span>
                <span className="rounded-full bg-[#f1f1f1] px-3 py-1">{tx(zh, "English / Cantonese", "英語／廣東話")}</span>
                <span className="rounded-full bg-[#cfece5] px-3 py-1">Feedback ✓</span>
              </div>
            </section>
            <ContactCard zh={zh} />
          </div>
          <div className="flex flex-col gap-4">
            <section className={panel}>
              <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Popular programmes", "熱門課程")}</h2>
              <p className="text-[20px] font-[590]">{tx(zh, "3 open", "3 個開放")}</p>
              <span className="mt-2 inline-flex rounded-full bg-[#cfece5] px-3 py-1 text-[12px] font-[510]">{tx(zh, "Enrolment open", "接受報名")}</span>
              <ul className="mt-3 flex flex-col gap-2 text-[14px] leading-5">
                {["Watercolour · Ages 6–9", "Creative Drawing · Ages 4–7", "Portfolio Studio · Ages 10–12", tx(zh, "Weekend & weekday slots", "週末及平日時段")].map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
                <li><Link href={programmes} className="text-[#0abab5]">→ {tx(zh, "View all programmes", "查看全部課程")}</Link></li>
              </ul>
            </section>
            <section className={panel}>
              <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Why parents book here", "家長為何在這裡報名")}</h2>
              <p className="mt-2 text-[14px] leading-5">{tx(zh, "Verified centre details and published programmes help families book with confidence.", "已驗證的中心資料及已刊登課程，讓家庭可以放心報名。")}</p>
              <span className="mt-3 inline-flex rounded-full bg-[#cfece5] px-3 py-1 text-[12px] font-[510]">Feedback ✓ · {tx(zh, "Verified", "已驗證")}</span>
              <p className="mt-3 text-[14px] leading-5">{tx(zh, "Marketplace enrolments include centre learning feedback where shown.", "市集報名在有顯示時包括中心學習回饋。")}</p>
              <Link href={programmes} className={`${crmSecondaryBtn} mt-4`}>{tx(zh, "See programmes", "查看課程")}</Link>
            </section>
          </div>
        </div>
      </CrmScreen>
    )
  }

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Centre Profile", "中心資料")}
        subtitle={tx(zh, "Marketplace identity, contact details and onboarding review status", "市集身份、聯絡資料及加入審核狀態")}
        action={
          <div className="flex gap-2">
            <button type="button" className={crmSecondaryBtn} onClick={() => setView("preview")}>{tx(zh, "Preview marketplace", "預覽市集")}</button>
            <button type="button" className={crmPrimaryBtn} onClick={() => setView("edit")}>{tx(zh, "Edit profile", "編輯資料")}</button>
          </div>
        }
      />
      <section className={`${panel} flex flex-wrap items-center gap-3`}>
        <div className="min-w-0 flex-1">
          <h2 className="text-[20px] font-[590] leading-[26px]">AAA Art Centre</h2>
          <p className="text-[14px] leading-5 text-[#5b716d]">{tx(zh, "Central branch · Marketplace listing live", "中環分店 · 市集列表已上線")}</p>
        </div>
        <span className="text-[14px] text-[#0abab5]">Feedback ✓</span>
        <span className="rounded-full bg-[#cfece5] px-3 py-1 text-[12px] font-[510]">{tx(zh, "Approved", "已批准")}</span>
      </section>
      <section className={panel}><PhotoGallery zh={zh} /></section>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_320px]">
        <div className="flex flex-col gap-4">
          <section className={panel}>
            <div className="h-[160px] rounded-[18px] bg-gradient-to-br from-[#e7f6f4] to-[#f3f0fb]" />
            <h2 className="mt-4 text-[20px] font-[590]">AAA Art Centre</h2>
            <p className="mt-2 text-[14px] leading-5">{tx(zh, "Children’s visual art classes designed around confident creative exploration.", "以自信創作探索為核心的兒童視覺藝術課。")}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[12px] font-[510]">
              <span>Visual Arts</span>
              <span className="rounded-full bg-[#f1f1f1] px-3 py-1">{tx(zh, "Ages 4–12", "4–12 歲")}</span>
              <span className="rounded-full bg-[#f1f1f1] px-3 py-1">{tx(zh, "English / Cantonese", "英語／廣東話")}</span>
              <span className="rounded-full bg-[#cfece5] px-3 py-1">Feedback ✓</span>
            </div>
          </section>
          <ContactCard zh={zh} />
        </div>
        <div className="flex flex-col gap-4">
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Profile completeness", "資料完整度")}</h2>
            <p className="text-[28px] font-[590] leading-[34px]">92%</p>
            <span className="mt-2 inline-flex rounded-full bg-[#cfece5] px-3 py-1 text-[12px] font-[510]">{tx(zh, "Ready for marketplace", "可上架市集")}</span>
            <ul className="mt-3 flex flex-col gap-2 text-[14px] leading-5">
              {[tx(zh, "Logo and cover", "標誌與封面"), tx(zh, "Centre description", "中心簡介"), tx(zh, "Contact and address", "聯絡及地址"), tx(zh, "Programmes", "課程"), tx(zh, "Facilities photos", "場地相片")].map((item) => (
                <li key={item} className="flex justify-between"><span>✓</span><span className="flex-1 pl-3">{item}</span></li>
              ))}
            </ul>
          </section>
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "ClassZ review", "ClassZ 審核")}</h2>
            <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">{tx(zh, "Centre status and commercial classification are reviewed by ClassZ during onboarding.", "中心狀態及商業分類會在加入時由 ClassZ 審核。")}</p>
            <span className="mt-3 inline-flex rounded-full bg-[#cfece5] px-3 py-1 text-[12px] font-[510]">{tx(zh, "Approved · 12 Sep 2026", "已於 2026 年 9 月 12 日批准")}</span>
            <p className="mt-3 text-[14px] leading-5">{tx(zh, "Request changes to locked classification through ClassZ support.", "如需更改已鎖定的分類，請透過 ClassZ 支援提出。")}</p>
            <Link href={help} className={`${crmSecondaryBtn} mt-4`}>{tx(zh, "Contact ClassZ", "聯絡 ClassZ")}</Link>
          </section>
        </div>
      </div>
      <Link href={payout} className={`${crmSecondaryBtn} w-fit`}>{tx(zh, "Payout account", "撥款帳戶")}</Link>
    </CrmScreen>
  )
}

function ContactCard({ zh }: { zh: boolean }) {
  const rows = [
    [tx(zh, "Address", "地址"), "12 Queen’s Road Central, Hong Kong"],
    [tx(zh, "Phone", "電話"), "+852 2345 6789"],
    [tx(zh, "Email", "電郵"), "hello@aaaartcentre.hk"],
    [tx(zh, "Website", "網站"), "aaaartcentre.hk"],
    [tx(zh, "Opening hours", "營業時間"), "Mon–Sun · 09:00–19:00"],
  ]
  return (
    <section className={panel}>
      <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "About & contact", "關於與聯絡")}</h2>
      <dl className="mt-3 grid gap-2 text-[14px] leading-5 sm:grid-cols-[140px_1fr]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents"><dt className="text-[#5b716d]">{k}</dt><dd className="font-[590]">{v}</dd></div>
        ))}
      </dl>
    </section>
  )
}
