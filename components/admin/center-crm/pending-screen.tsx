"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { CrmPageFade, crmCanvas, crmCard, crmSecondaryBtn } from "@/components/admin/center-crm/crm-ui"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"

type PendingCopy = {
  titleEn: string
  titleZh: string
  bodyEn: string
  bodyZh: string
  existing?: string
  existingEn?: string
  existingZh?: string
}

/** In-shell placeholder for Figma screens that are not part of this pass. */
const PENDING: Record<string, PendingCopy> = {
  notifications: {
    titleEn: "Notifications",
    titleZh: "通知",
    bodyEn: "The notifications screen is not in this pass. There is no notifications feed to show.",
    bodyZh: "通知畫面不在這次範圍。目前沒有通知資料可顯示。",
  },
  messages: {
    titleEn: "Messages",
    titleZh: "訊息",
    bodyEn: "Parent messages are not connected yet. This inbox stays empty until that screen is built.",
    bodyZh: "家長訊息尚未接上。這個收件箱會保持空白，直到該畫面完成。",
  },
  students: {
    titleEn: "Students",
    titleZh: "學員",
    bodyEn: "The students workspace from the centre CRM page is not in this pass.",
    bodyZh: "中心 CRM 的學員工作區不在這次範圍。",
    existing: "/admin/students",
    existingEn: "Open the current students page",
    existingZh: "開啟現有學員頁",
  },
  staff: {
    titleEn: "Staff",
    titleZh: "職員",
    bodyEn: "Staff profiles, roles and teaching distribution are not in this pass.",
    bodyZh: "職員資料、角色與教學分配不在這次範圍。",
    existing: "/admin/teachers",
    existingEn: "Open the current teachers page",
    existingZh: "開啟現有導師頁",
  },
  enrolments: {
    titleEn: "Enrolments",
    titleZh: "報名",
    bodyEn: "Enrolments and the waitlist are not in this pass.",
    bodyZh: "報名與候補名單不在這次範圍。",
    existing: "/admin/bookings",
    existingEn: "Open the current bookings page",
    existingZh: "開啟現有預約頁",
  },
  tasks: {
    titleEn: "Tasks",
    titleZh: "任務",
    bodyEn: "The tasks workspace is not in this pass.",
    bodyZh: "任務工作區不在這次範圍。",
    existing: "/admin/tasks",
    existingEn: "Open the current tasks page",
    existingZh: "開啟現有任務頁",
  },
  payments: {
    titleEn: "Payments",
    titleZh: "付款",
    bodyEn: "Payments and payout detail are not in this pass.",
    bodyZh: "付款與撥款明細不在這次範圍。",
    existing: "/admin/payments",
    existingEn: "Open the current payments page",
    existingZh: "開啟現有付款頁",
  },
  plan: {
    titleEn: "Plan & billing",
    titleZh: "方案與帳單",
    bodyEn: "Plan and billing are not in this pass.",
    bodyZh: "方案與帳單不在這次範圍。",
    existing: "/admin/subscription",
    existingEn: "Open the current plan page",
    existingZh: "開啟現有方案頁",
  },
  promotions: {
    titleEn: "Promotions",
    titleZh: "推廣",
    bodyEn: "Promotions are not in this pass.",
    bodyZh: "推廣不在這次範圍。",
    existing: "/admin/marketing",
    existingEn: "Open the current marketing page",
    existingZh: "開啟現有行銷頁",
  },
  centres: {
    titleEn: "Centres",
    titleZh: "中心",
    bodyEn: "Switching branches and the centres list are not in this pass.",
    bodyZh: "分店切換與中心列表不在這次範圍。",
    existing: "/admin/center-crm",
    existingEn: "Open the centre picker",
    existingZh: "開啟中心選擇",
  },
  settings: {
    titleEn: "Settings",
    titleZh: "設定",
    bodyEn: "Settings and audit are not in this pass.",
    bodyZh: "設定與審計不在這次範圍。",
  },
  help: {
    titleEn: "Help & support",
    titleZh: "說明與支援",
    bodyEn: "Help and support is not in this pass.",
    bodyZh: "說明與支援不在這次範圍。",
  },
  "teaching-mode": {
    titleEn: "Teaching mode",
    titleZh: "教學模式",
    bodyEn: "Teaching mode is not available. Opening it does not lock messages, payments or management tools.",
    bodyZh: "教學模式尚未提供。開啟此頁不會鎖定訊息、付款或管理工具。",
  },
  "teaching-profile": {
    titleEn: "Teaching profile",
    titleZh: "教學檔案",
    bodyEn: "The teaching profile editor is not in this pass.",
    bodyZh: "教學檔案編輯不在這次範圍。",
    existing: "/admin/teachers",
    existingEn: "Open the current teachers page",
    existingZh: "開啟現有導師頁",
  },
}

export function CrmPendingScreen({ slug }: { slug: string }) {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const search = useSearchParams()
  const { href } = useCrmShell()
  const copy = PENDING[slug] || {
    titleEn: "This screen",
    titleZh: "此畫面",
    bodyEn: "This centre CRM screen is not in this pass.",
    bodyZh: "此中心 CRM 畫面不在這次範圍。",
  }
  const query = search.get("q")

  return (
    <div className={crmCanvas}>
      <CrmPageFade />
      <div className="relative mx-auto flex w-full max-w-[1176px] flex-col gap-4 px-6 py-6">
        <h1 className="text-[32px] font-[590] leading-[38px]">{zh ? copy.titleZh : copy.titleEn}</h1>
        <section className={`${crmCard} p-[18px]`}>
          <p className="text-[14px] leading-5 text-[#18302e]">{zh ? copy.bodyZh : copy.bodyEn}</p>
          {query ? (
            <p className="mt-3 text-[12px] font-[510] leading-4 text-[#5b716d]">
              {zh ? `搜尋「${query}」尚未接上。` : `Search for “${query}” is not connected.`}
            </p>
          ) : null}
        </section>
        {copy.existing ? (
          <Link href={href(copy.existing)} className={`${crmSecondaryBtn} w-fit`}>
            {zh ? copy.existingZh : copy.existingEn}
          </Link>
        ) : null}
      </div>
    </div>
  )
}
