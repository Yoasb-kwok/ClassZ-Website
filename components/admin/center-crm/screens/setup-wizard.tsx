"use client"

import Link from "next/link"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, Field, PhotoGallery, areaClass, crmPrimaryBtn, crmSecondaryBtn, fieldClass, panel, tx } from "@/components/admin/center-crm/screens/ui"

const STEPS = ["contact", "verification", "profile", "hours", "branch", "payout", "review", "pending"] as const
type Step = (typeof STEPS)[number]

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export function SetupWizard({ initial = "contact" }: { initial?: string }) {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const start = (STEPS as readonly string[]).includes(initial) ? (initial as Step) : "contact"
  const [step, setStep] = useState<Step>(start)
  const [files, setFiles] = useState({ business: "business-registration.jpg", owner: "owner-authorisation.jpg" })
  const programmes = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/programs` : "/admin/programs")
  const profile = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/profile` : "/admin/centre-profile")
  const notifications = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/notifications` : "/admin/center-crm/setup")

  if (step === "pending") {
    return (
      <CrmScreen>
        <CrmTitle title={tx(zh, "Centre submitted — Pending review", "中心已提交 — 等待審核")} subtitle={tx(zh, "ClassZ is checking your business and marketplace details.", "ClassZ 正在核對你的業務及市集資料。")} />
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "What to do now", "現在可以做什麼")}</h2>
          <p className="mt-2 text-[14px] leading-5">
            {tx(zh, "You can prepare programme drafts while ClassZ reviews your centre. You will receive a notification when the review is complete. Marketplace publishing remains unavailable until approval.", "ClassZ 審核中心期間，你可以準備課程草稿。審核完成後你會收到通知。批准前不能在市集刊登。")}
          </p>
        </section>
        <div className="flex flex-wrap gap-2">
          <Link href={programmes} className={crmPrimaryBtn}>{tx(zh, "Prepare programme draft", "準備課程草稿")}</Link>
          <Link href={profile} className={crmSecondaryBtn}>{tx(zh, "View centre details", "查看中心資料")}</Link>
          <Link href={notifications} className={crmSecondaryBtn}>{tx(zh, "Notifications", "通知")}</Link>
        </div>
      </CrmScreen>
    )
  }

  if (step === "review") {
    return (
      <CrmScreen>
        <CrmTitle title={tx(zh, "Centre setup — Review and submit", "中心設定 — 覆核並提交")} subtitle={tx(zh, "Step 6 of 6 · Check the details before ClassZ’s manual review.", "第 6 步，共 6 步 · 在 ClassZ 人手審核前核對資料。")} />
        <ReviewBlock title={tx(zh, "Contact and address", "聯絡及地址")} lines={["AAA Art Centre Limited", "AAA Art Centre", "Karen Lau", "hello@aaa-art.hk", "+852 2345 6789", "18 Queen’s Road East", "Wan Chai", "Hong Kong Island"]} action={tx(zh, "Edit contact and address", "編輯聯絡及地址")} onEdit={() => setStep("contact")} />
        <ReviewBlock title={tx(zh, "Verification", "驗證")} lines={["71234567", "Limited company", "Karen Lau", "Director", files.business, files.owner]} action={tx(zh, "Edit verification", "編輯驗證")} onEdit={() => setStep("verification")} />
        <ReviewBlock title={tx(zh, "Marketplace profile", "市集檔案")} lines={["Visual Arts", "Cantonese · English", "Creative art learning for children aged 4–12.", "4–12 years", "centre-cover.jpg"]} action={tx(zh, "Edit marketplace profile", "編輯市集檔案")} onEdit={() => setStep("profile")} />
        <ReviewBlock title={tx(zh, "First branch", "第一間分店")} lines={["Central Studio", "18 Queen’s Road East, 3/F", "+852 2345 6789", "Wan Chai"]} action={tx(zh, "Edit first branch", "編輯第一間分店")} onEdit={() => setStep("branch")} />
        <ReviewBlock title={tx(zh, "Payout account", "撥款帳戶")} lines={["AAA Art Centre Limited", "HSBC Hong Kong", "004", "808", "finance@aaa-art.hk"]} action={tx(zh, "Edit payout account", "編輯撥款帳戶")} onEdit={() => setStep("payout")} />
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "After submitting", "提交之後")}</h2>
          <p className="mt-2 text-[14px] leading-5">{tx(zh, "ClassZ checks the business and centre details manually. You can prepare programme drafts while review is pending. Publishing to the marketplace begins after approval.", "ClassZ 會人手核對業務及中心資料。審核期間你可以準備課程草稿。批准後才會開始在市集刊登。")}</p>
        </section>
        <button type="button" className={`${crmPrimaryBtn} w-fit`} onClick={() => setStep("pending")}>{tx(zh, "Submit centre for review", "提交中心以供審核")}</button>
        <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setStep("payout")}>{tx(zh, "Back to payout account", "返回撥款帳戶")}</button>
      </CrmScreen>
    )
  }

  if (step === "hours") {
    return (
      <CrmScreen>
        <CrmTitle title={tx(zh, "Centre setup — Opening hours", "中心設定 — 營業時間")} subtitle={tx(zh, "Set each weekday independently. Closed days do not display opening or closing fields.", "每個星期日可獨立設定。休息日不會顯示開門或關門欄位。")} />
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Business hours", "營業時間")}</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {DAYS.map((day) => (
              <li key={day} className="grid items-center gap-3 lg:grid-cols-[140px_1fr_1fr_1fr]">
                <span className="text-[14px] font-[590]">{day}</span>
                <Field label={tx(zh, "Status", "狀態")}>
                  <select className={fieldClass} defaultValue={day === "Sunday" ? "Closed" : "Open"}>
                    <option>Open</option>
                    <option>Closed</option>
                  </select>
                </Field>
                {day === "Sunday" ? (
                  <>
                    <span />
                    <span />
                  </>
                ) : (
                  <>
                    <Field label={tx(zh, "Opens", "開門")}><select className={fieldClass} defaultValue="09:00"><option>09:00</option><option>10:00</option></select></Field>
                    <Field label={tx(zh, "Closes", "關門")}><select className={fieldClass} defaultValue="18:00"><option>18:00</option><option>19:00</option></select></Field>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
        <button type="button" className={`${crmPrimaryBtn} w-fit`} onClick={() => setStep("profile")}>{tx(zh, "Save opening hours", "儲存營業時間")}</button>
      </CrmScreen>
    )
  }

  return (
    <CrmScreen>
      {step === "contact" ? (
        <>
          <CrmTitle title={tx(zh, "Centre setup — Contact and address", "中心設定 — 聯絡及地址")} subtitle={tx(zh, "Step 1 of 6 · Complete all required business and contact details.", "第 1 步，共 6 步 · 填寫所有必須的業務及聯絡資料。")} />
          <section className={`${panel} flex flex-col gap-4`}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Centre identity", "中心身份")}</h2>
            <Field label={tx(zh, "Legal business name *", "法定業務名稱 *")}><input className={fieldClass} defaultValue="AAA Art Centre Limited" /></Field>
            <Field label={tx(zh, "Centre display name *", "中心顯示名稱 *")}><input className={fieldClass} defaultValue="AAA Art Centre" /></Field>
            <Field label={tx(zh, "Authorised contact *", "授權聯絡人 *")}><input className={fieldClass} defaultValue="Karen Lau" /></Field>
            <Field label={tx(zh, "Centre email *", "中心電郵 *")}><input className={fieldClass} defaultValue="hello@aaa-art.hk" /></Field>
            <Field label={tx(zh, "Address line 1 *", "地址第一行 *")}><input className={fieldClass} defaultValue="18 Queen’s Road East" /></Field>
            <Field label={tx(zh, "Address line 2", "地址第二行")}><input className={fieldClass} defaultValue="3/F · Central Studio" /></Field>
            <Field label={tx(zh, "District *", "地區 *")}><input className={fieldClass} defaultValue="Wan Chai" /></Field>
            <Field label={tx(zh, "Centre phone *", "中心電話 *")}><input className={fieldClass} defaultValue="+852 2345 6789" /></Field>
            <Field label={tx(zh, "Company registration number *", "公司註冊編號 *")}><input className={fieldClass} defaultValue="71234567" /></Field>
            <Field label={tx(zh, "Region *", "區域 *")}>
              <select className={fieldClass} defaultValue="Hong Kong Island"><option>Hong Kong Island</option><option>Kowloon</option><option>New Territories</option></select>
            </Field>
          </section>
          <button type="button" className={`${crmPrimaryBtn} w-fit`} onClick={() => setStep("verification")}>{tx(zh, "Continue to verification", "前往驗證")}</button>
          <Link href={shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/centres` : "/admin/center-crm/setup")} className={`${crmSecondaryBtn} w-fit`}>{tx(zh, "Back", "返回")}</Link>
        </>
      ) : null}
      {step === "verification" ? (
        <>
          <CrmTitle title={tx(zh, "Centre setup — Verification", "中心設定 — 驗證")} subtitle={tx(zh, "Step 2 of 6 · ClassZ manually reviews the business and ownership documents.", "第 2 步，共 6 步 · ClassZ 會人手審核業務及擁有權文件。")} />
          <section className={`${panel} flex flex-col gap-4`}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Business and owner", "業務及負責人")}</h2>
            <Field label={tx(zh, "Business registration number *", "商業登記編號 *")}><input className={fieldClass} defaultValue="71234567" /></Field>
            <Field label={tx(zh, "Legal entity type *", "法律實體類型 *")}><select className={fieldClass} defaultValue="Limited company"><option>Limited company</option><option>Sole proprietorship</option></select></Field>
            <Field label={tx(zh, "Owner’s full name *", "負責人全名 *")}><input className={fieldClass} defaultValue="Karen Lau" /></Field>
            <Field label={tx(zh, "Owner’s role *", "負責人角色 *")}><select className={fieldClass} defaultValue="Director"><option>Director</option><option>Owner</option></select></Field>
          </section>
          <UploadCard zh={zh} title={tx(zh, "Business registration certificate *", "商業登記證 *")} file={files.business} onFile={(name) => setFiles({ ...files, business: name })} onRemove={() => setFiles({ ...files, business: "" })} />
          <UploadCard zh={zh} title={tx(zh, "Owner identity / authorisation *", "負責人身份／授權 *")} file={files.owner} onFile={(name) => setFiles({ ...files, owner: name })} onRemove={() => setFiles({ ...files, owner: "" })} />
          <section className={panel}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Review and verification", "覆核及驗證")}</h2>
            <p className="mt-2 text-[14px] leading-5">{tx(zh, "Upload JPG documents only, up to 2 MB each. The owner is responsible for providing valid business and authorisation details.", "只可上傳 JPG 文件，每份最大 2 MB。負責人須提供有效的業務及授權資料。")}</p>
          </section>
          <button type="button" className={`${crmPrimaryBtn} w-fit`} onClick={() => setStep("profile")}>{tx(zh, "Continue to profile", "前往檔案")}</button>
          <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setStep("contact")}>{tx(zh, "Back to contact", "返回聯絡資料")}</button>
        </>
      ) : null}
      {step === "profile" ? (
        <>
          <CrmTitle title={tx(zh, "Centre setup — Marketplace profile", "中心設定 — 市集檔案")} subtitle={tx(zh, "Step 3 of 6 · This information is shown to parents.", "第 3 步，共 6 步 · 這些資料會向家長顯示。")} />
          <section className={`${panel} flex flex-col gap-4`}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Centre profile", "中心檔案")}</h2>
            <Field label={tx(zh, "Centre category *", "中心類別 *")}><select className={fieldClass} defaultValue="Visual Arts"><option>Visual Arts</option><option>Language</option></select></Field>
            <Field label={tx(zh, "Teaching languages *", "教學語言 *")}><select className={fieldClass} defaultValue="Cantonese · English"><option>Cantonese · English</option><option>English</option><option>Cantonese</option></select></Field>
            <Field label={tx(zh, "Description *", "簡介 *")}><textarea className={areaClass} defaultValue="Creative art learning for children aged 4–12." /></Field>
            <p className="text-[12px] leading-4 text-[#5b716d]">{tx(zh, "Up to 250 words.", "最多 250 字。")}</p>
            <Field label={tx(zh, "Age range *", "年齡範圍 *")}><select className={fieldClass} defaultValue="4–12 years"><option>4–12 years</option><option>6–12 years</option></select></Field>
            <Field label={tx(zh, "Additional information", "其他資料")}><textarea className={areaClass} defaultValue="Small class size · SEN-inclusive" /></Field>
          </section>
          <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setStep("hours")}>{tx(zh, "Edit opening hours", "編輯營業時間")}</button>
          <section className={panel}><PhotoGallery zh={zh} /></section>
          <button type="button" className={`${crmPrimaryBtn} w-fit`} onClick={() => setStep("branch")}>{tx(zh, "Continue to branch", "前往分店")}</button>
          <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setStep("verification")}>{tx(zh, "Back to verification", "返回驗證")}</button>
        </>
      ) : null}
      {step === "branch" ? (
        <>
          <CrmTitle title={tx(zh, "Centre setup — First branch", "中心設定 — 第一間分店")} subtitle={tx(zh, "Step 4 of 6 · Schedules belong to a branch; capacity belongs to each class group.", "第 4 步，共 6 步 · 時間表屬於分店；名額屬於每個班組。")} />
          <section className={`${panel} flex flex-col gap-4`}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Branch details", "分店資料")}</h2>
            <Field label={tx(zh, "Branch name *", "分店名稱 *")}><input className={fieldClass} defaultValue="Central Studio" /></Field>
            <Field label={tx(zh, "Branch phone *", "分店電話 *")}><input className={fieldClass} defaultValue="+852 2345 6789" /></Field>
            <Field label={tx(zh, "Lesson address *", "上課地址 *")}><input className={fieldClass} defaultValue="18 Queen’s Road East, 3/F" /></Field>
            <Field label={tx(zh, "District *", "地區 *")}><input className={fieldClass} defaultValue="Wan Chai" /></Field>
          </section>
          <button type="button" className={`${crmPrimaryBtn} w-fit`} onClick={() => setStep("payout")}>{tx(zh, "Continue to payout account", "前往撥款帳戶")}</button>
          <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setStep("profile")}>{tx(zh, "Back to profile", "返回檔案")}</button>
        </>
      ) : null}
      {step === "payout" ? (
        <>
          <CrmTitle title={tx(zh, "Centre setup — Payout account", "中心設定 — 撥款帳戶")} subtitle={tx(zh, "Step 5 of 6 · Only the owner can change bank account details.", "第 5 步，共 6 步 · 只有負責人可以更改銀行帳戶資料。")} />
          <section className={`${panel} flex flex-col gap-4`}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Business bank details", "業務銀行資料")}</h2>
            <Field label={tx(zh, "Account holder *", "帳戶持有人 *")}><input className={fieldClass} defaultValue="AAA Art Centre Limited" /></Field>
            <Field label={tx(zh, "Bank *", "銀行 *")}><input className={fieldClass} defaultValue="HSBC Hong Kong" /></Field>
            <Field label={tx(zh, "Bank code *", "銀行編號 *")}><input className={fieldClass} defaultValue="004" /></Field>
            <Field label={tx(zh, "Branch code *", "分行編號 *")}><input className={fieldClass} defaultValue="808" /></Field>
            <Field label={tx(zh, "Account number *", "帳戶號碼 *")}><input className={fieldClass} defaultValue="123456782" /></Field>
            <Field label={tx(zh, "Payout email *", "撥款電郵 *")}><input className={fieldClass} defaultValue="finance@aaa-art.hk" /></Field>
          </section>
          <button type="button" className={`${crmPrimaryBtn} w-fit`} onClick={() => setStep("review")}>{tx(zh, "Review centre", "覆核中心")}</button>
          <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setStep("branch")}>{tx(zh, "Back to branch", "返回分店")}</button>
        </>
      ) : null}
    </CrmScreen>
  )
}

function ReviewBlock({ title, lines, action, onEdit }: { title: string; lines: string[]; action: string; onEdit: () => void }) {
  return (
    <section className={panel}>
      <h2 className="text-[16px] font-[590] leading-[22px]">{title}</h2>
      <ul className="mt-2 flex flex-col text-[14px] leading-5">
        {lines.filter(Boolean).map((line) => <li key={line}>{line}</li>)}
      </ul>
      <button type="button" className={`${crmSecondaryBtn} mt-3`} onClick={onEdit}>{action}</button>
    </section>
  )
}

function UploadCard({ zh, title, file, onFile, onRemove }: { zh: boolean; title: string; file: string; onFile: (name: string) => void; onRemove: () => void }) {
  return (
    <section className={panel}>
      <h2 className="text-[16px] font-[590] leading-[22px]">{title}</h2>
      {file ? <p className="mt-2 text-[14px] leading-5">{file}</p> : null}
      <p className="text-[12px] leading-4 text-[#5b716d]">{tx(zh, "JPG only · Maximum 2 MB per file", "只限 JPG · 每份最大 2 MB")}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <label className={`${crmPrimaryBtn} cursor-pointer`}>
          {tx(zh, "Upload / replace", "上傳／更換")}
          <input type="file" accept="image/jpeg,.jpg,.jpeg" className="sr-only" onChange={(event) => {
            const next = event.target.files?.[0]
            if (!next) return
            const jpeg = next.type === "image/jpeg" || /\.jpe?g$/i.test(next.name)
            if (!jpeg || next.size > 2 * 1024 * 1024) return
            onFile(next.name)
          }} />
        </label>
        <button type="button" className={crmSecondaryBtn}>{tx(zh, "Preview", "預覽")}</button>
        <button type="button" className={crmSecondaryBtn} onClick={onRemove}>{tx(zh, "Remove", "移除")}</button>
      </div>
    </section>
  )
}
