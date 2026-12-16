"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, noStaff, panel, tx } from "@/components/admin/center-crm/screens/ui"

export function TeachingModeScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const back = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}` : "/admin/center-crm/setup")

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Who is teaching?", "誰在教學？")}
        subtitle={tx(zh, "Choose your own account and verify your password. Records will show your name, even on the common laptop.", "請選擇自己的帳戶並驗證密碼。即使使用中心共用電腦，紀錄也會顯示你的名字。")}
      />
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Centre teaching team", "中心教學團隊")}</h2>
        <p className="mt-4 text-[14px] leading-5 text-[#5b716d]">{noStaff(zh)}</p>
      </section>
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Away from the centre?", "不在中心？")}</h2>
        <p className="mt-2 text-[14px] leading-5">
          {tx(zh, "Use your own ClassZ account on mobile or sign in to the web CRM. The same centre permissions and teaching records apply across devices.", "請在手機使用自己的 ClassZ 帳戶，或登入網頁 CRM。同一套中心權限及教學紀錄會在各裝置生效。")}
        </p>
      </section>
      <Link href={back} className="inline-flex h-10 w-fit items-center rounded-full border border-[#d9e6e3] bg-white px-4 text-[14px] font-[590]">
        {tx(zh, "← Back", "← 返回")}
      </Link>
    </CrmScreen>
  )
}
