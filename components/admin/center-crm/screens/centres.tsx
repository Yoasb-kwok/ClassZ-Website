"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, crmSecondaryBtn, panel, tx } from "@/components/admin/center-crm/screens/ui"
import { SetupWizard } from "@/components/admin/center-crm/screens/setup-wizard"

const CENTRES = [
  ["AAA Art Centre · Central", "Approved · 248 students · Marketplace live", "open"],
  ["AAA Art Centre · Kowloon", "Approved · No enrolments yet", "open"],
  ["AAA Art Centre · Sai Ying Pun", "Review pending · No enrolments yet · Publishing locked", "pending"],
]

export function CentresScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const step = useSearchParams().get("step")
  const daily = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}` : "/admin/center-crm/setup")

  if (step) return <SetupWizard initial={step} />

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Centres & branches", "中心與分店")}
        subtitle={tx(zh, "Select a centre to manage its profile and programmes.", "選擇中心以管理其資料及課程。")}
        action={
          <Link href={shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/centres?step=contact` : "/admin/center-crm/setup/wizard")} className={crmSecondaryBtn}>
            {tx(zh, "Add centre", "新增中心")}
          </Link>
        }
      />
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Centre access", "中心權限")}</h2>
        <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">
          {tx(zh, "The owner can view all centres. A manager only accesses the assigned centre and cannot view other branches’ financial income or owner-only business and bank details.", "負責人可以查看全部中心。經理只能進入獲指派的中心，不能查看其他分店的財務收入，或只限負責人的業務及銀行資料。")}
        </p>
      </section>
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Your centres", "你的中心")}</h2>
        <ul className="mt-3 flex flex-col gap-4">
          {CENTRES.map((centre) => (
            <li key={centre[0]} className="flex flex-wrap items-center gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-[590] leading-5">{centre[0]}</span>
                <span className="block text-[12px] leading-4 text-[#5b716d]">{centre[1]}</span>
              </span>
              {centre[2] === "pending" ? (
                <Link href={shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/centres?step=pending` : "/admin/center-crm/setup/wizard?step=pending")} className={crmSecondaryBtn}>
                  {tx(zh, "View submission", "查看提交")}
                </Link>
              ) : (
                <Link href={daily} className={crmSecondaryBtn}>{tx(zh, "Open centre", "開啟中心")}</Link>
              )}
            </li>
          ))}
        </ul>
      </section>
    </CrmScreen>
  )
}
