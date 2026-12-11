"use client"

import Link from "next/link"
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { getClasszSession } from "@/lib/classz-auth"
import { apiGet } from "@/lib/classz-api-client"
import { clearCenterCrmScope, setCenterCrmScope } from "@/lib/center-crm-scope"
import {
  crmItemHref,
  crmNavGroupsFor,
  crmNavIsActive,
  crmRoleLabel,
  resolveCrmRole,
  withCrmRole,
  type CrmWorkspaceRole,
} from "@/lib/center-crm-nav"
import { useLanguage } from "@/components/language-provider"
import { CrmIcon } from "@/components/admin/center-crm/crm-icon"

type CentreProfile = {
  center_name?: string
  district?: string | null
}

type CrmShellContextValue = {
  centerId: number | null
  role: CrmWorkspaceRole
  explicitRole: boolean
  centreName: string
  branchLabel: string
  userName: string
  userInitials: string
  href: (path: string) => string
}

const CrmShellContext = createContext<CrmShellContextValue | null>(null)

export function useCrmShell() {
  const value = useContext(CrmShellContext)
  if (!value) throw new Error("useCrmShell must be used inside CrmWorkspaceShell")
  return value
}

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return "CZ"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase()
}

export function CrmWorkspaceShell({
  mode,
  children,
}: {
  mode: "workspace" | "setup"
  children: React.ReactNode
}) {
  const params = useParams()
  const pathname = usePathname() || ""
  const searchParams = useSearchParams()
  const router = useRouter()
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const centerId = mode === "workspace" ? Number(params?.centerId) : null
  const validCenter = Number.isFinite(centerId) && (centerId as number) > 0
  const [sessionRole, setSessionRole] = useState<string | null>(null)
  const [sessionName, setSessionName] = useState("")
  const [platformAdmin, setPlatformAdmin] = useState(false)
  const { role, explicit } = resolveCrmRole(sessionRole, searchParams.get("crmRole"))
  const [centreName, setCentreName] = useState("")
  const [branchLabel, setBranchLabel] = useState("")
  const [profileLoaded, setProfileLoaded] = useState(mode !== "workspace")
  const [navOpen, setNavOpen] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const session = getClasszSession()
    setSessionRole(session?.user.role || null)
    setSessionName(session?.user.name || "")
    setPlatformAdmin(session?.user.role === "platform_admin")
    setReady(true)
  }, [])

  useEffect(() => {
    if (!validCenter || centerId == null) {
      clearCenterCrmScope()
      return
    }
    setCenterCrmScope(centerId)
    return () => clearCenterCrmScope()
  }, [centerId, validCenter])

  useEffect(() => {
    if (!validCenter) return
    let cancelled = false
    apiGet<CentreProfile>("/profile")
      .then((row) => {
        if (cancelled) return
        setCentreName(String(row?.center_name || ""))
        setBranchLabel(String(row?.district || ""))
      })
      .catch(() => {
        if (!cancelled) {
          setCentreName("")
          setBranchLabel("")
        }
      })
      .finally(() => {
        if (!cancelled) setProfileLoaded(true)
      })
    return () => {
      cancelled = true
    }
  }, [validCenter, centerId])

  const userName = sessionName || (zh ? "已登入" : "Signed in")
  const userInitials = initialsOf(sessionName || "ClassZ")
  const groups = useMemo(() => crmNavGroupsFor(role), [role])
  const href = (path: string) => withCrmRole(path, role, explicit)
  const displayCentre = !profileLoaded ? "…" : centreName || (zh ? "尚未有中心" : "No centre yet")
  const displayBranch = branchLabel || (!profileLoaded ? "…" : zh ? "尚未設定分店" : "No branch yet")
  const backHref = platformAdmin ? "/admin/center-crm" : "/admin"
  const barHeight = role === "owner" ? "h-[76px]" : "h-[66px]"

  const contextValue: CrmShellContextValue = {
    centerId: validCenter ? (centerId as number) : null,
    role,
    explicitRole: explicit,
    centreName: displayCentre,
    branchLabel,
    userName,
    userInitials,
    href,
  }

  if (!ready) {
    return (
      <div className="flex h-[100dvh] items-center justify-center bg-[#f5f5f5]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#0abab5] border-t-transparent" />
      </div>
    )
  }

  if (mode === "workspace" && !validCenter) {
    return <div className="p-8 text-sm text-[#db5461]">{zh ? "中心編號不正確" : "Invalid centre id"}</div>
  }

  const sidebar = (
    <div className="flex h-full w-[216px] flex-col gap-[10px] bg-[#fafafa] p-3">
      <Link href={href(validCenter ? `/admin/center-crm/${centerId}` : "/admin/center-crm/setup")} className="flex w-[192px] items-center gap-[10px]">
        <span className="flex size-10 items-center justify-center rounded-[12px] bg-[#172d2c] text-[18px] font-[590] leading-[22px] text-white">
          C
        </span>
        <span className="flex w-[142px] flex-col gap-0.5">
          <span className="text-[16px] font-[590] leading-[22px] text-[#203331]">ClassZ</span>
          <span className="text-[10px] font-[510] leading-4 text-[#5b716d]">CENTRE WORKSPACE</span>
        </span>
      </Link>

      <Link
        href={href(platformAdmin ? "/admin/center-crm" : validCenter ? `/admin/center-crm/${centerId}` : "/admin/center-crm/setup")}
        className="flex w-[192px] flex-col gap-1 rounded-[14px] bg-[#f1f1f1] p-2.5 text-left"
      >
        <span className="truncate text-[12px] font-[590] leading-5 text-[#18302e]">{displayCentre}</span>
        <span className="truncate text-[11px] font-[510] leading-4 text-[#5b716d]">{displayBranch}</span>
      </Link>

      <nav className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
        {groups.map((group) => (
          <div key={group.titleEn} className="flex w-[192px] flex-col gap-[3px]">
            <p className="text-[10px] font-[510] leading-4 text-[#5b716d]">{zh ? group.titleZh : group.titleEn}</p>
            {group.items.map((item) => {
              const itemHref = href(crmItemHref(item, validCenter ? (centerId as number) : null, role))
              const active = crmNavIsActive(pathname, itemHref, item.id)
              return (
                <Link
                  key={item.id}
                  href={itemHref}
                  onClick={() => setNavOpen(false)}
                  className={`flex h-[34px] items-center gap-3 rounded-[22px] px-3 text-[12px] leading-5 ${
                    active ? "bg-[#172d2c] text-white" : "text-[#203331] hover:bg-[#f1f1f1]"
                  }`}
                >
                  <CrmIcon name={item.icon} />
                  <span className="truncate">{zh ? item.labelZh : item.labelEn}</span>
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="flex w-[192px] items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-2xl bg-[#f1f1f1] text-[11px] font-[590] text-[#18302e]">
          {userInitials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[12px] font-[590] leading-5 text-[#203331]">{userName}</span>
          <span className="block text-[10px] font-[510] leading-4 text-[#5b716d]">{crmRoleLabel(role, zh)}</span>
        </span>
      </div>
    </div>
  )

  return (
    <CrmShellContext.Provider value={contextValue}>
      <div className="flex h-[100dvh] overflow-hidden bg-[#fafafa] text-[#18302e]">
        <aside className="hidden h-full shrink-0 lg:block">{sidebar}</aside>
        {navOpen ? (
          <div className="fixed inset-0 z-40 lg:hidden">
            <button type="button" className="absolute inset-0 bg-black/40" aria-label={zh ? "關閉選單" : "Close menu"} onClick={() => setNavOpen(false)} />
            <aside className="relative z-10 h-full shadow-xl">{sidebar}</aside>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col bg-[#f5f5f5]">
          <header className={`flex shrink-0 items-center gap-[14px] bg-white/95 px-[18px] ${barHeight}`}>
            <button
              type="button"
              className="inline-flex h-10 items-center justify-center rounded-[18px] border border-[#d9e6e3] bg-white px-3 text-[14px] font-[590] text-[#18302e] lg:hidden"
              onClick={() => setNavOpen(true)}
            >
              {zh ? "選單" : "Menu"}
            </button>
            <button
              type="button"
              onClick={() => router.push(backHref)}
              className="inline-flex h-10 w-[82px] shrink-0 items-center justify-center rounded-[18px] border border-[#d9e6e3] bg-white text-[14px] font-[590] text-[#18302e]"
            >
              {zh ? "← 返回" : "← Back"}
            </button>
            <form
              className="flex h-10 w-full max-w-[340px] items-center gap-2 rounded-[20px] bg-[#f1f1f1] px-2.5"
              onSubmit={(event) => {
                event.preventDefault()
                const data = new FormData(event.currentTarget)
                const q = String(data.get("q") || "").trim()
                const target = validCenter
                  ? `/admin/center-crm/${centerId}/module/students${q ? `?q=${encodeURIComponent(q)}` : ""}`
                  : "/admin/center-crm/setup"
                router.push(href(target))
              }}
            >
              <CrmIcon name="search" className="size-4 text-[#5b716d]" />
              <input
                name="q"
                placeholder={zh ? "搜尋課堂、學員或課程" : "Search classes, children or programmes"}
                className="w-full bg-transparent text-[12px] font-[510] leading-4 text-[#18302e] outline-none placeholder:text-[#5b716d]"
              />
            </form>
            <div className="min-w-px flex-1" />
            <span className="hidden h-[34px] max-w-[134px] items-center truncate rounded-[14px] bg-[#f1f1f1] px-3 text-[12px] font-[510] text-[#18302e] sm:inline-flex">
              {displayBranch}
            </span>
            <Link href={href(validCenter ? `/admin/center-crm/${centerId}/module/notifications` : "/admin/center-crm/setup")} aria-label={zh ? "通知" : "Notifications"} className="text-[#18302e]">
              <CrmIcon name="bell" />
            </Link>
            <span className="flex size-8 items-center justify-center rounded-2xl bg-[#f1f1f1] text-[11px] font-[590] text-[#18302e]">
              {userInitials}
            </span>
            <span className="hidden w-[140px] truncate text-[12px] font-[510] leading-4 text-[#5b716d] md:inline">
              {userName}
            </span>
          </header>
          <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </CrmShellContext.Provider>
  )
}
