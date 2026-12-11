import { learningRecordListPath } from "@/lib/activity-learning-record"
import { centerCrmFlowPath } from "@/lib/center-crm-scope"

/** Figma workspace roles on page 7079:7062. Portal sessions only have coach vs centre admin. */
export type CrmWorkspaceRole = "owner" | "manager" | "coach"

export type CrmNavDest =
  | { kind: "overview" }
  | { kind: "flow"; flow: "programs" | "schedule" }
  | { kind: "module"; slug: string }
  | { kind: "path"; path: string | ((role: CrmWorkspaceRole) => string) }

export type CrmNavItem = {
  id: string
  icon: string
  labelEn: string
  labelZh: string
  roles: CrmWorkspaceRole[]
  dest: CrmNavDest
}

export type CrmNavGroup = {
  titleEn: string
  titleZh: string
  items: CrmNavItem[]
}

/**
 * Workspace navigation from CRM / Daily overview shells
 * (owner 7084:7273, manager 7547:34098, coach 7547:34257).
 * Hidden items in Figma are omitted per role rather than rendered.
 */
export const CRM_NAV_GROUPS: CrmNavGroup[] = [
  {
    titleEn: "OVERVIEW",
    titleZh: "總覽",
    items: [
      {
        id: "daily",
        icon: "daily",
        labelEn: "Daily overview",
        labelZh: "每日總覽",
        roles: ["owner", "manager", "coach"],
        dest: { kind: "overview" },
      },
      {
        id: "business",
        icon: "business",
        labelEn: "Business overview",
        labelZh: "業務總覽",
        roles: ["owner", "manager"],
        dest: { kind: "path", path: "/admin" },
      },
      {
        id: "notifications",
        icon: "notifications",
        labelEn: "Notifications",
        labelZh: "通知",
        roles: ["owner", "manager", "coach"],
        dest: { kind: "module", slug: "notifications" },
      },
    ],
  },
  {
    titleEn: "COMMUNICATION",
    titleZh: "通訊",
    items: [
      {
        id: "messages",
        icon: "messages",
        labelEn: "Messages",
        labelZh: "訊息",
        roles: ["owner", "manager"],
        dest: { kind: "module", slug: "messages" },
      },
    ],
  },
  {
    titleEn: "PEOPLE",
    titleZh: "人員",
    items: [
      {
        id: "students",
        icon: "students",
        labelEn: "Students",
        labelZh: "學員",
        roles: ["owner", "manager", "coach"],
        dest: { kind: "module", slug: "students" },
      },
      {
        id: "staff",
        icon: "staff",
        labelEn: "Staff",
        labelZh: "職員",
        roles: ["owner", "manager", "coach"],
        dest: { kind: "module", slug: "staff" },
      },
      {
        id: "enrolments",
        icon: "enrolments",
        labelEn: "Enrolments",
        labelZh: "報名",
        roles: ["owner", "manager"],
        dest: { kind: "module", slug: "enrolments" },
      },
    ],
  },
  {
    titleEn: "OPERATIONS",
    titleZh: "營運",
    items: [
      {
        id: "schedule",
        icon: "schedule",
        labelEn: "Schedule",
        labelZh: "時間表",
        roles: ["owner", "manager", "coach"],
        dest: { kind: "flow", flow: "schedule" },
      },
      {
        id: "programmes",
        icon: "programmes",
        labelEn: "Programmes",
        labelZh: "課程",
        roles: ["owner", "manager"],
        dest: { kind: "flow", flow: "programs" },
      },
      {
        id: "records",
        icon: "records",
        labelEn: "Learning records",
        labelZh: "學習紀錄",
        roles: ["owner", "manager", "coach"],
        dest: {
          kind: "path",
          path: (role) => learningRecordListPath(role === "coach" ? "coach" : "center_admin"),
        },
      },
      {
        id: "tasks",
        icon: "tasks",
        labelEn: "Tasks",
        labelZh: "任務",
        roles: ["owner", "manager"],
        dest: { kind: "module", slug: "tasks" },
      },
    ],
  },
  {
    titleEn: "FINANCE",
    titleZh: "財務",
    items: [
      {
        id: "payments",
        icon: "payments",
        labelEn: "Payments",
        labelZh: "付款",
        roles: ["owner", "manager"],
        dest: { kind: "module", slug: "payments" },
      },
      {
        id: "plan",
        icon: "plan",
        labelEn: "Plan & billing",
        labelZh: "方案與帳單",
        roles: ["owner", "manager"],
        dest: { kind: "module", slug: "plan" },
      },
      {
        id: "promotions",
        icon: "promotions",
        labelEn: "Promotions",
        labelZh: "推廣",
        roles: ["owner", "manager"],
        dest: { kind: "module", slug: "promotions" },
      },
    ],
  },
  {
    titleEn: "CENTRE",
    titleZh: "中心",
    items: [
      {
        id: "profile",
        icon: "profile",
        labelEn: "Centre profile",
        labelZh: "中心資料",
        roles: ["owner", "manager"],
        dest: { kind: "path", path: "/admin/centre-profile" },
      },
      {
        id: "centres",
        icon: "centres",
        labelEn: "Centres",
        labelZh: "中心",
        roles: ["owner"],
        dest: { kind: "module", slug: "centres" },
      },
      {
        id: "settings",
        icon: "settings",
        labelEn: "Settings",
        labelZh: "設定",
        roles: ["owner", "manager", "coach"],
        dest: { kind: "module", slug: "settings" },
      },
      {
        id: "help",
        icon: "help",
        labelEn: "Help & support",
        labelZh: "說明與支援",
        roles: ["owner", "manager", "coach"],
        dest: { kind: "module", slug: "help" },
      },
    ],
  },
]

export function parseCrmRole(value: string | null | undefined): CrmWorkspaceRole | null {
  if (value === "owner" || value === "manager" || value === "coach") return value
  return null
}

/** Coach sessions use the coach shell. Everyone else defaults to owner until a manager role exists. */
export function resolveCrmRole(
  sessionRole: string | null | undefined,
  queryRole: string | null | undefined,
): { role: CrmWorkspaceRole; explicit: boolean } {
  const explicit = parseCrmRole(queryRole)
  if (explicit) return { role: explicit, explicit: true }
  if (sessionRole === "coach") return { role: "coach", explicit: false }
  return { role: "owner", explicit: false }
}

export function crmNavGroupsFor(role: CrmWorkspaceRole): CrmNavGroup[] {
  return CRM_NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => item.roles.includes(role)),
  })).filter((group) => group.items.length > 0)
}

export function crmItemHref(
  item: CrmNavItem,
  centerId: number | null,
  role: CrmWorkspaceRole,
): string {
  const base = centerId ? `/admin/center-crm/${centerId}` : "/admin/center-crm/setup"
  switch (item.dest.kind) {
    case "overview":
      return base
    case "flow":
      return centerId ? centerCrmFlowPath(centerId, item.dest.flow) : base
    case "module":
      return centerId ? `${base}/module/${item.dest.slug}` : base
    case "path":
      return typeof item.dest.path === "function" ? item.dest.path(role) : item.dest.path
  }
}

export function withCrmRole(href: string, role: CrmWorkspaceRole, explicit: boolean): string {
  if (!explicit || !href.startsWith("/admin/center-crm")) return href
  const [path, qs] = href.split("?")
  const params = new URLSearchParams(qs || "")
  params.set("crmRole", role)
  const next = params.toString()
  return next ? `${path}?${next}` : path
}

export function crmNavIsActive(pathname: string, href: string, itemId: string): boolean {
  const path = href.split("?")[0]
  const current = pathname.split("?")[0]
  if (path === "/admin/center-crm/setup") return itemId === "daily" && current === path
  if (path === "/admin") return current === "/admin"
  if (/\/admin\/center-crm\/\d+$/.test(path)) return current === path
  return current === path || current.startsWith(`${path}/`)
}

export function crmRoleLabel(role: CrmWorkspaceRole, zh: boolean): string {
  if (role === "manager") return zh ? "經理" : "Manager"
  if (role === "coach") return zh ? "導師" : "Coach"
  return zh ? "負責人" : "Owner"
}
