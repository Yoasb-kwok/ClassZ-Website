"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, Field, SoftTabs, crmPrimaryBtn, crmSecondaryBtn, fieldClass, panel, tx } from "@/components/admin/center-crm/screens/ui"

type Tab = "general" | "notifications" | "security" | "audit"

export function SettingsScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const params = useSearchParams()
  const initial = params.get("view") === "payout" ? "payout" : params.get("view") === "edit-payout" ? "edit" : "settings"
  const [view, setView] = useState<"settings" | "payout" | "edit">(initial)
  const [tab, setTab] = useState<Tab>("general")
  const base = shell.centerId ? `/admin/center-crm/${shell.centerId}` : "/admin/center-crm/setup"
  const profile = shell.href(`${base}/module/profile`)
  const centres = shell.href(`${base}/module/centres`)

  if (view === "edit") {
    return (
      <CrmScreen>
        <CrmTitle title={tx(zh, "Edit payout account", "編輯撥款帳戶")} subtitle={tx(zh, "Owner or assigned Manager · Enter the receiving bank details carefully.", "負責人或獲指派的經理 · 請小心輸入收款銀行資料。")} />
        <section className={`${panel} flex flex-col gap-4`}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Bank details", "銀行資料")}</h2>
          <Field label={tx(zh, "Account holder’s name *", "帳戶持有人姓名 *")}><input className={fieldClass} defaultValue="AAA Art Centre Limited" /></Field>
          <Field label={tx(zh, "Bank Code *", "銀行編號 *")}><input className={fieldClass} defaultValue="004" /></Field>
          <Field label={tx(zh, "Branch Code *", "分行編號 *")}><input className={fieldClass} defaultValue="808" /></Field>
          <Field label={tx(zh, "Account number *", "帳戶號碼 *")}><input className={fieldClass} defaultValue="123456782" /></Field>
          <p className="text-[12px] leading-4 text-[#5b716d]">{tx(zh, "Incorrect account details may prevent the transfer. Changes apply to future payouts; existing payout records retain their destination.", "帳戶資料錯誤可能令轉帳失敗。更改適用於日後撥款；現有撥款紀錄保留原來目的地。")}</p>
        </section>
        <button type="button" className={`${crmPrimaryBtn} w-fit`} onClick={() => setView("payout")}>{tx(zh, "Save payout account", "儲存撥款帳戶")}</button>
        <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setView("payout")}>{tx(zh, "← Payout account", "← 撥款帳戶")}</button>
      </CrmScreen>
    )
  }

  if (view === "payout") {
    return (
      <CrmScreen>
        <CrmTitle title={tx(zh, "Payout account", "撥款帳戶")} subtitle={tx(zh, "The receiving bank account for the selected centre.", "所選中心的收款銀行帳戶。")} />
        <section className={panel}>
          <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">{tx(zh, "Selected centre", "所選中心")}</p>
          <p className="text-[16px] font-[590] leading-[22px]">Central Studio</p>
        </section>
        <section className={panel}>
          <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">{tx(zh, "Receiving bank", "收款銀行")}</p>
          <p className="text-[20px] font-[590] leading-[26px]">HSBC · ···· 6782</p>
          <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">{tx(zh, "The payout detail records the destination used for that transfer. Bank arrival follows the provider’s standard bank-transfer schedule.", "撥款明細記錄該次轉帳使用的目的地。銀行到帳時間依機構的標準轉帳時間表。")}</p>
        </section>
        <button type="button" className={`${crmPrimaryBtn} w-fit`} onClick={() => setView("edit")}>{tx(zh, "Edit receiving account", "編輯收款帳戶")}</button>
        <p className="text-[12px] leading-4 text-[#5b716d]">{tx(zh, "Owners and assigned managers can edit this centre’s receiving account after verifying their own password.", "負責人及獲指派的經理在驗證自己的密碼後，可以編輯此中心的收款帳戶。")}</p>
        <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setView("settings")}>{tx(zh, "← Centre settings", "← 中心設定")}</button>
      </CrmScreen>
    )
  }

  return (
    <CrmScreen>
      <CrmTitle title={tx(zh, "Settings", "設定")} subtitle={tx(zh, "Centre preferences and account access.", "中心偏好及帳戶存取。")} />
      <SoftTabs
        value={tab}
        onChange={(id) => setTab(id as Tab)}
        items={[
          { id: "general", label: tx(zh, "General", "一般") },
          { id: "notifications", label: tx(zh, "Notifications", "通知") },
          { id: "security", label: tx(zh, "Security", "安全") },
          { id: "audit", label: tx(zh, "Audit log", "審計紀錄") },
        ]}
      />
      {tab === "general" ? (
        <>
          <section className={`${panel} flex flex-col gap-4`}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Preferences", "偏好")}</h2>
            <Field label={tx(zh, "Language", "語言")}><input className={fieldClass} defaultValue="English" /></Field>
            <Field label={tx(zh, "Time zone", "時區")}><input className={fieldClass} defaultValue="Hong Kong · UTC+8" /></Field>
          </section>
          <div className="flex flex-wrap gap-2">
            <Link href={profile} className={crmSecondaryBtn}>{tx(zh, "Centre profile", "中心資料")}</Link>
            <Link href={centres} className={crmSecondaryBtn}>{tx(zh, "Centres & branches", "中心與分店")}</Link>
          </div>
          <button type="button" className={`${crmPrimaryBtn} w-fit`}>{tx(zh, "Save changes", "儲存變更")}</button>
          <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setView("payout")}>{tx(zh, "Payout account", "撥款帳戶")}</button>
        </>
      ) : null}
      {tab === "notifications" ? (
        <>
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Learning feedback reminders", "學習回饋提醒")}</h2>
            <p className="mt-2 text-[14px] leading-5">{tx(zh, "Reminders are sent on day 5 and day 6. Feedback is overdue after day 7. These reminders follow the ClassZ feedback agreement.", "提醒會在第 5 日及第 6 日發送。第 7 日後回饋逾期。這些提醒依照 ClassZ 回饋協議。")}</p>
          </section>
          <section className={`${panel} flex flex-col gap-4`}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Centre alerts", "中心提示")}</h2>
            <Field label={tx(zh, "Attendance reminder", "出席提醒")}><input className={fieldClass} defaultValue={tx(zh, "On", "開啟")} /></Field>
            <Field label={tx(zh, "New parent messages", "新家長訊息")}><input className={fieldClass} defaultValue={tx(zh, "On", "開啟")} /></Field>
          </section>
          <button type="button" className={`${crmPrimaryBtn} w-fit`}>{tx(zh, "Save changes", "儲存變更")}</button>
        </>
      ) : null}
      {tab === "security" ? (
        <>
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Account security", "帳戶安全")}</h2>
            <p className="mt-3 text-[14px] font-[590] leading-5">{tx(zh, "Two-step verification · Required for owners", "兩步驗證 · 負責人必須使用")}</p>
            <p className="mt-1 text-[14px] leading-5 text-[#5b716d]">{tx(zh, "3 active sessions · Latest: Safari on macOS", "3 個使用中的工作階段 · 最近：macOS 上的 Safari")}</p>
            <button type="button" className={`${crmSecondaryBtn} mt-4`}>{tx(zh, "Sign out other sessions", "登出其他工作階段")}</button>
          </section>
          <button type="button" className={`${crmPrimaryBtn} w-fit`}>{tx(zh, "Save changes", "儲存變更")}</button>
        </>
      ) : null}
      {tab === "audit" ? (
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Recent changes", "最近變更")}</h2>
          <ul className="mt-4 flex flex-col gap-4 text-[14px] leading-5">
            {[
              ["Today · 09:42", "Karen Lau", tx(zh, "Updated Central branch profile", "更新了中環分店資料")],
              ["Today · 09:18", "Emily Chan", tx(zh, "Confirmed individual replacement", "確認了個別補堂")],
              ["Yesterday · 17:04", "Athena Wang", tx(zh, "Submitted Learning Record", "提交了學習紀錄")],
              ["18 Oct · 14:12", "Karen Lau", tx(zh, "Updated centre role permissions", "更新了中心角色權限")],
            ].map((row) => (
              <li key={row[0]} className="grid gap-2 sm:grid-cols-3">
                <span className="text-[#5b716d]">{row[0]}</span>
                <span>{row[1]}</span>
                <span>{row[2]}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </CrmScreen>
  )
}
