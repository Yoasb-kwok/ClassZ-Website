"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { apiGet } from "@/lib/classz-api-client"
import { adminFlowHref } from "@/lib/center-crm-scope"
import { classesRangePath } from "@/lib/center-schedule"
import { learningRecordListPath } from "@/lib/activity-learning-record"
import { crmRoleLabel, type CrmWorkspaceRole } from "@/lib/center-crm-nav"
import { isDemoSession } from "@/components/admin/use-admin-api"
import { CrmPageFade, crmCanvas, crmCard, crmPrimaryBtn, crmSecondaryBtn } from "@/components/admin/center-crm/crm-ui"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"

type ClassRow = {
  id: string
  name: string
  instructor: string
  start: string
  end: string
  enrolled: number
  code: string
}

type StaffLoad = {
  id: string
  name: string
  classes: number
  students: number
}

type Guardian = {
  child: string
  parent: string
  phone: string
}

type OverviewData = {
  classes: ClassRow[] | null
  staff: StaffLoad[] | null
  guardians: Guardian[]
  ready: boolean
}

function parseWhen(value: string) {
  const date = new Date(value.includes("T") ? value : value.replace(" ", "T"))
  return Number.isNaN(date.getTime()) ? null : date
}

function clock(value: string) {
  const date = parseWhen(value)
  if (!date) return ""
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`
}

function startOfDay(date: Date) {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

function startOfWeek(date: Date) {
  const next = startOfDay(date)
  const day = next.getDay()
  next.setDate(next.getDate() - (day === 0 ? 6 : day - 1))
  return next
}

function mapClass(row: Record<string, unknown>): ClassRow {
  return {
    id: String(row.id ?? ""),
    name: String(row.name || ""),
    instructor: String(row.instructor || ""),
    start: String(row.start_time || ""),
    end: String(row.end_time || ""),
    enrolled: Number(row.enrolled_count) || 0,
    code: String(row.class_code || row.program_code || ""),
  }
}

function samePerson(a: string, b: string) {
  return a.trim().toLowerCase() === b.trim().toLowerCase()
}

function personInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
  return (parts[0] || name).slice(0, 2).toUpperCase()
}

function useOverviewData(role: CrmWorkspaceRole): OverviewData {
  const [data, setData] = useState<OverviewData>({ classes: null, staff: null, guardians: [], ready: false })

  useEffect(() => {
    if (isDemoSession()) {
      setData({ classes: null, staff: null, guardians: [], ready: true })
      return
    }
    let cancelled = false
    const today = startOfDay(new Date())
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    const weekStart = startOfWeek(today)
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekEnd.getDate() + 6)

    const jobs: Promise<void>[] = [
      apiGet<Record<string, unknown>[]>(classesRangePath(today, today))
        .then((rows) => {
          if (cancelled) return
          const classes = (Array.isArray(rows) ? rows : []).map(mapClass).filter((row) => row.id && row.start)
          classes.sort((a, b) => a.start.localeCompare(b.start))
          setData((prev) => ({ ...prev, classes }))
        })
        .catch(() => {
          if (!cancelled) setData((prev) => ({ ...prev, classes: null }))
        }),
      Promise.all([
        apiGet<Record<string, unknown>[]>("/instructors").catch(() => []),
        apiGet<Record<string, unknown>[]>(classesRangePath(weekStart, weekEnd)).catch(() => []),
      ]).then(([instructors, weekClasses]) => {
        if (cancelled) return
        const classes = (Array.isArray(weekClasses) ? weekClasses : []).map(mapClass)
        const named = (Array.isArray(instructors) ? instructors : [])
          .map((row) => ({ id: String(row.id ?? ""), name: String(row.name || "") }))
          .filter((row) => row.name)
        const staff = named.map((person) => {
          const mine = classes.filter((row) => samePerson(row.instructor, person.name))
          return {
            id: person.id || person.name,
            name: person.name,
            classes: mine.length,
            students: mine.reduce((sum, row) => sum + row.enrolled, 0),
          }
        })
        setData((prev) => ({ ...prev, staff }))
      }).catch(() => {
        if (!cancelled) setData((prev) => ({ ...prev, staff: null }))
      }),
    ]

    if (role === "coach") {
      jobs.push(
        apiGet<Array<{ parents_name?: string | null; full_name?: string | null; mobile?: string | null; student_profiles?: Array<{ full_name?: string }>; profiles?: Array<{ full_name?: string }> }>>("/users")
          .then((rows) => {
            if (cancelled) return
            const guardians: Guardian[] = []
            for (const parent of Array.isArray(rows) ? rows : []) {
              const profiles = parent.student_profiles || parent.profiles || []
              const parentName = String(parent.parents_name || parent.full_name || "")
              const phone = String(parent.mobile || "")
              for (const profile of profiles) {
                if (!profile.full_name) continue
                guardians.push({ child: profile.full_name, parent: parentName, phone })
                if (guardians.length >= 2) break
              }
              if (guardians.length >= 2) break
            }
            setData((prev) => ({ ...prev, guardians }))
          })
          .catch(() => {}),
      )
    }

    Promise.all(jobs).finally(() => {
      if (!cancelled) setData((prev) => ({ ...prev, ready: true }))
    })
    return () => {
      cancelled = true
    }
  }, [role])

  return data
}

function Count({ value }: { value: number | null }) {
  return <p className="text-[32px] font-[590] leading-[38px] text-[#18302e]">{value == null ? "—" : value}</p>
}

function ActionTile({
  title,
  value,
  caption,
  action,
  href,
  primary,
  emphasize,
}: {
  title: string
  value: string
  caption: string
  action: string
  href: string
  primary?: boolean
  emphasize?: boolean
}) {
  return (
    <section className={`${crmCard} flex min-h-[138px] flex-col gap-[7px] p-[14px]`}>
      <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">{title}</p>
      <div className="flex items-center gap-2.5">
        <p className={`w-[50px] text-[32px] font-[590] leading-[38px] ${emphasize ? "text-[#fc5555]" : "text-[#18302e]"}`}>{value}</p>
        <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">{caption}</p>
      </div>
      <Link href={href} className={`${primary ? crmPrimaryBtn : crmSecondaryBtn} mt-auto w-full`}>
        {action}
      </Link>
    </section>
  )
}

function ClassTimeline({
  title,
  classes,
  empty,
  attendanceLabel,
  pathname,
}: {
  title: string
  classes: ClassRow[]
  empty: string
  attendanceLabel: string
  pathname: string
}) {
  return (
    <section className={`${crmCard} p-[17px]`}>
      <h2 className="text-[16px] font-[590] leading-[22px]">{title}</h2>
      {classes.length === 0 ? (
        <p className="px-1 py-8 text-[14px] leading-5 text-[#5b716d]">{empty}</p>
      ) : (
        <div className="relative mt-4">
          {classes.length > 1 ? <span aria-hidden className="absolute bottom-8 left-[16px] top-8 w-px bg-[#cfe8e4]" /> : null}
          <ul className="flex flex-col gap-3">
            {classes.map((item) => (
              <li key={item.id} className="relative flex min-h-[98px] items-center gap-3">
                <span aria-hidden className="relative z-[1] ml-3 size-2.5 shrink-0 rounded-full bg-[#0abab5]" />
                <div className="w-[68px] shrink-0">
                  <p className="text-[14px] font-[590] leading-5">{clock(item.start)}</p>
                  <p className="text-[12px] leading-4 text-[#5b716d]">{clock(item.end)}</p>
                </div>
                <div className="h-[74px] w-[88px] shrink-0 rounded-[12px] bg-[#f1f1f1]" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-[590] leading-5">{item.name || "—"}</p>
                  <p className="truncate text-[12px] leading-4 text-[#5b716d]">{item.instructor || "—"}</p>
                  <p className="truncate text-[12px] leading-4 text-[#5b716d]">
                    {item.code ? `${item.code} · ` : ""}
                    {item.enrolled} ClassZ students
                  </p>
                </div>
                <Link
                  href={adminFlowHref(pathname, "attendance", { classId: item.id })}
                  className={`${crmSecondaryBtn} h-11 shrink-0 rounded-full`}
                >
                  {attendanceLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export function DailyOverview() {
  const pathname = usePathname() || ""
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const data = useOverviewData(shell.role)
  const roleLabel = crmRoleLabel(shell.role, zh)
  const dateLine = new Date().toLocaleDateString(zh ? "zh-HK" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })
  const branch = shell.branchLabel
  const classes = data.classes
  const bookings = classes ? classes.reduce((sum, row) => sum + row.enrolled, 0) : null
  const recordsHref = shell.href(learningRecordListPath(shell.role === "coach" ? "coach" : "center_admin"))
  const scheduleHref = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/schedule` : "/admin/center-crm/setup")
  const messagesHref = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/messages` : "/admin/center-crm/setup")
  const teachingHref = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/teaching-profile` : "/admin/center-crm/setup")
  const teachingModeHref = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/teaching-mode` : "/admin/center-crm/setup")
  const nextClass = classes?.find((row) => {
    const end = parseWhen(row.end)
    return !end || end.getTime() >= Date.now()
  }) || classes?.[0]
  const myLoad = data.staff?.find((row) => samePerson(row.name, shell.userName))
  const workload = shell.role === "coach"
    ? myLoad
      ? [myLoad]
      : data.staff
        ? [{ id: "me", name: shell.userName, classes: 0, students: 0 }]
        : []
    : (data.staff || []).slice(0, 4)

  return (
    <div className={crmCanvas}>
      <CrmPageFade />
      <div className="relative mx-auto flex w-full max-w-[1176px] flex-col gap-4 px-6 py-6">
        <header className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-[32px] font-[590] leading-[38px]">{zh ? "每日總覽" : "Daily overview"}</h1>
            <p className="mt-1 text-[12px] font-[510] leading-4 text-[#5b716d]">
              {dateLine}
              {branch ? ` · ${branch}` : ""}
            </p>
          </div>
          {shell.role !== "coach" ? (
            <Link href={scheduleHref} className={`${crmPrimaryBtn} hidden w-[168px] shrink-0 sm:inline-flex`}>
              {zh ? "新增時間表" : "Add schedule"}
            </Link>
          ) : null}
        </header>

        <div className="flex flex-col gap-6 xl:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <section className={`${crmCard} p-5`}>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#f1f1f1] text-[22px] font-[590] text-[#18302e]">
                    {shell.userInitials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[20px] font-[590] leading-[26px]">{shell.userName}</p>
                    <p className="truncate text-[12px] font-[510] leading-4 text-[#5b716d]">
                      {roleLabel} · {shell.centreName}
                      {branch ? `, ${branch}` : ""}
                    </p>
                    <Link href={teachingHref} className="text-[12px] font-[510] leading-4 text-[#0abab5]">
                      {zh ? "管理教學檔案 →" : "Manage teaching profile →"}
                    </Link>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 lg:w-[348px]">
                  <div>
                    <Count value={data.ready ? (classes ? classes.length : null) : null} />
                    <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">{zh ? "今日課堂" : "Classes today"}</p>
                  </div>
                  <div>
                    <Count value={data.ready ? bookings : null} />
                    <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">{zh ? "ClassZ 預約" : "ClassZ bookings"}</p>
                  </div>
                  <div>
                    <Count value={data.ready ? (shell.role === "coach" ? (classes ? classes.length : null) : (data.staff ? data.staff.length : null)) : null} />
                    <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">
                      {shell.role === "coach" ? (zh ? "班組" : "Class groups") : zh ? "教學職員" : "Teaching staff"}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {shell.role === "coach" ? (
              <div className="grid gap-4 md:grid-cols-3">
                <ActionTile
                  title={zh ? "待完成回饋" : "Feedback due"}
                  value="—"
                  caption={zh ? "尚未有回饋佇列" : "No feedback queue"}
                  action={zh ? "完成回饋" : "Complete feedback"}
                  href={recordsHref}
                  primary
                />
                <ActionTile
                  title={zh ? "點名" : "Attendance"}
                  value={data.ready && classes ? String(classes.length) : "—"}
                  caption={
                    zh
                      ? "今日課堂可點名"
                      : classes && classes.length === 1
                        ? "class to mark"
                        : "classes to mark"
                  }
                  action={zh ? "點名" : "Take attendance"}
                  href={nextClass ? adminFlowHref(pathname, "attendance", { classId: nextClass.id }) : scheduleHref}
                />
                <ActionTile
                  title={zh ? "下一堂" : "Next class"}
                  value={nextClass ? clock(nextClass.start) : "—"}
                  caption={nextClass?.name || (zh ? "今日沒有課堂" : "No class today")}
                  action={zh ? "開啟課堂" : "Open class"}
                  href={nextClass ? adminFlowHref(pathname, "attendance", { classId: nextClass.id }) : scheduleHref}
                />
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-3">
                <ActionTile
                  title={zh ? "待完成回饋" : "Feedback due"}
                  value="—"
                  caption={zh ? "尚未有回饋佇列" : "No feedback queue"}
                  action={zh ? "完成回饋" : "Complete feedback"}
                  href={recordsHref}
                  primary
                />
                <ActionTile
                  title={zh ? "調堂" : "Rearrangement"}
                  value="—"
                  caption={zh ? "沒有待安排的課堂" : "No lesson to rearrange"}
                  action={zh ? "安排課堂" : "Arrange lesson"}
                  href={scheduleHref}
                />
                <ActionTile
                  title={zh ? "未讀訊息" : "Unread messages"}
                  value="—"
                  caption={zh ? "沒有訊息收件箱" : "No message inbox"}
                  action={zh ? "開啟訊息" : "Open messages"}
                  href={messagesHref}
                />
              </div>
            )}

            <ClassTimeline
              title={zh ? "今日課堂" : "Today's classes"}
              classes={classes || []}
              empty={
                classes
                  ? zh
                    ? "今日沒有課堂。"
                    : "No classes today."
                  : zh
                    ? "課堂名單尚未接上。"
                    : "Class list is not available."
              }
              attendanceLabel={zh ? "點名" : "Take attendance"}
              pathname={pathname}
            />

            {shell.role !== "coach" ? (
              <section className={`${crmCard} flex flex-col gap-3 p-[17px] sm:flex-row sm:items-center`}>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[16px] font-[590] leading-[22px]">{zh ? "分店表現" : "Your branch performance"}</h2>
                  <p className="mt-1 text-[12px] font-[510] leading-4 text-[#5b716d]">
                    {zh
                      ? "圖表、財務與學員趨勢在業務總覽。"
                      : "Charts, finance and student trends live in Business overview."}
                  </p>
                </div>
                <Link href={shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/business` : "/admin")} className={`${crmSecondaryBtn} shrink-0`}>
                  {zh ? "業務總覽" : "Business overview"}
                </Link>
              </section>
            ) : null}
          </div>

          <aside className="flex w-full shrink-0 flex-col gap-4 xl:w-[328px]">
            {shell.role !== "coach" ? (
              <section className={`${crmCard} p-[17px]`}>
                <h2 className="text-[16px] font-[590] leading-[22px]">{zh ? "中心更新" : "Centre updates"}</h2>
                <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">
                  {zh ? "尚未有訊息或學習紀錄更新。" : "No messages or learning-record updates yet."}
                </p>
              </section>
            ) : null}

            <section className={`${crmCard} p-[17px]`}>
              <h2 className="text-[16px] font-[590] leading-[22px]">
                {shell.role === "coach" ? (zh ? "我的教學量" : "My teaching workload") : zh ? "教學量" : "Teaching workload"}
              </h2>
              <p className="mt-1 text-[12px] font-[510] leading-4 text-[#5b716d]">
                {zh ? "本週課堂 · 時數尚未記錄" : "This week · hours are not recorded"}
              </p>
              {workload.length === 0 ? (
                <p className="mt-4 text-[14px] leading-5 text-[#5b716d]">{zh ? "尚未有教學職員。" : "No teaching staff yet."}</p>
              ) : (
                <ul className="mt-3 flex flex-col gap-4">
                  {workload.map((person) => (
                    <li key={person.id}>
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-full bg-[#f1f1f1] text-[11px] font-[590]">
                          {personInitials(person.name)}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[14px] font-[590] leading-5">{person.name}</span>
                          <span className="block text-[12px] leading-4 text-[#5b716d]">
                            {zh
                              ? `${person.classes} 堂 · ${person.students} 位學員`
                              : `${person.classes} classes · ${person.students} students`}
                          </span>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {shell.role === "coach" ? (
              <section className={`${crmCard} p-[17px]`}>
                <h2 className="text-[16px] font-[590] leading-[22px]">{zh ? "監護人聯絡" : "Guardian contacts"}</h2>
                <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">
                  {zh
                    ? "開啟學員資料以聯絡其監護人，查詢到達或安全事宜。"
                    : "Open a student profile to call their guardian about arrival or safety."}
                </p>
                {data.guardians.length === 0 ? (
                  <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">{zh ? "尚未有監護人聯絡。" : "No guardian contacts yet."}</p>
                ) : (
                  <ul className="mt-3 flex flex-col gap-3">
                    {data.guardians.map((person) => (
                      <li key={`${person.child}-${person.phone}`} className="flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-full bg-[#f1f1f1] text-[11px] font-[590]">
                          {personInitials(person.child)}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[14px] font-[590] leading-5">{person.child}</span>
                          <span className="block truncate text-[12px] leading-4 text-[#5b716d]">
                            {[person.parent, person.phone].filter(Boolean).join(" · ") || "—"}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ) : (
              <section className={`${crmCard} flex flex-col gap-2 p-4`}>
                <h2 className="text-[16px] font-[590] leading-[22px]">{zh ? "小組撥款" : "Group payout"}</h2>
                <p className="text-[12px] font-[510] leading-4 text-[#5b716d]">
                  {zh ? "尚未有待完成的小組撥款。" : "No group payout is waiting."}
                </p>
                <p className="text-[20px] font-[590] leading-[26px]">—</p>
                <p className="rounded-[14px] bg-[#f1f1f1] px-1.5 py-1.5 text-[12px] font-[510] leading-4">
                  {zh ? "撥款日期會在小組完成後出現" : "Payout dates appear after a group is completed"}
                </p>
              </section>
            )}
          </aside>
        </div>

        {shell.role !== "coach" ? (
          <section className={`${crmCard} flex flex-col gap-3 p-[18px]`}>
            <h2 className="text-[16px] font-[590] leading-[22px]">{zh ? "正在使用中心的共用電腦？" : "Using the common centre laptop?"}</h2>
            <p className="text-[14px] leading-5">
              {zh
                ? "把電腦交給另一位職員前，請先開啟教學模式。每位老師使用自己的身份；訊息、付款與管理工具會被鎖定。"
                : "Open Teaching mode before handing the laptop to another staff member. Each teacher uses their own identity; messages, payments and management tools are locked."}
            </p>
            <Link href={teachingModeHref} className={`${crmPrimaryBtn} w-[260px]`}>
              {zh ? "開啟教學模式" : "Open Teaching mode"}
            </Link>
          </section>
        ) : null}
      </div>
    </div>
  )
}

/** Figma 7084:7610 — shown when the signed-in centre has not been created yet. */
export function SetupFirstCentre() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const cards = [
    { en: "Students", zh: "學員" },
    { en: "Classes", zh: "課堂" },
    { en: "Payouts", zh: "撥款" },
  ]
  return (
    <div className={crmCanvas}>
      <CrmPageFade />
      <div className="relative mx-auto flex w-full max-w-[1176px] flex-col gap-4 px-6 py-6">
        <header>
          <h1 className="text-[32px] font-[590] leading-[38px]">
            {zh ? "每日總覽 — 建立你的第一間中心" : "Daily overview — Set up your first centre"}
          </h1>
          <p className="mt-1 text-[12px] font-[510] leading-4 text-[#5b716d]">
            {zh ? "歡迎使用 ClassZ · 尚未有報名或財務資料。" : "Welcome to ClassZ · No enrolment or financial data yet."}
          </p>
        </header>
        <section className={`${crmCard} p-[17px]`}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{zh ? "建立你的第一間中心" : "Set up your first centre"}</h2>
          <p className="mt-2 max-w-[1100px] text-[14px] leading-5 text-[#5b716d]">
            {zh
              ? "加入業務資料、驗證文件、市集檔案、營業時間、第一間分店與收款帳戶。ClassZ 會在中心於市集上架前先審核。"
              : "Add your business details, verification documents, marketplace profile, business hours, first branch and payout account. ClassZ reviews the centre before marketplace publishing."}
          </p>
        </section>
        <Link href={shell.href("/admin/center-crm/setup/wizard")} className={`${crmPrimaryBtn} w-fit min-w-[250px]`}>
          {zh ? "建立第一間中心" : "Set up first centre"}
        </Link>
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <section key={card.en} className={`${crmCard} min-h-[134px] p-[17px]`}>
              <h2 className="text-[16px] font-[590] leading-[22px]">{zh ? card.zh : card.en}</h2>
              <p className="mt-3 text-[32px] font-[590] leading-[38px]">—</p>
              <p className="mt-2 text-[12px] font-[510] leading-4 text-[#5b716d]">
                {zh ? "審核及開始運作後才會出現。" : "Appears after approval and activity."}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
