"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, Field, SoftTabs, areaClass, crmPrimaryBtn, crmSecondaryBtn, fieldClass, panel, tx } from "@/components/admin/center-crm/screens/ui"

type Status = "Open" | "Completed" | "Overdue" | "Waiting"
type Filter = "mine" | "team" | "today" | "overdue" | "completed"
type View = "list" | "create" | "edit" | "simple" | "mia" | "renew"

type Task = {
  id: string
  title: string
  related: string
  owner: string
  due: string
  status: Status
  mine: boolean
  open: "mia" | "renew" | "simple" | "none"
  instructions?: string
  priority?: string
  page?: string
}

const INITIAL: Task[] = [
  {
    id: "oscar",
    title: "Submit Oscar’s Learning Record",
    related: "Watercolour · Class completed",
    owner: "Athena Wang",
    due: "Today · 17:00",
    status: "Overdue",
    mine: false,
    open: "none",
  },
  {
    id: "mia",
    title: "Confirm Mia’s programme availability",
    related: "Parent message",
    owner: "Karen Lau",
    due: "Today · 15:00",
    status: "Open",
    mine: true,
    open: "mia",
  },
  {
    id: "evidence",
    title: "Review payout evidence",
    related: "Exception CZ-97864",
    owner: "Emily Ko",
    due: "24 Oct",
    status: "Waiting",
    mine: false,
    open: "none",
  },
  {
    id: "renew",
    title: "Renew Golden Top promotion",
    related: "Watercolour listing",
    owner: "Leo Ho",
    due: "26 Oct",
    status: "Open",
    mine: false,
    open: "renew",
  },
  {
    id: "guardian",
    title: "Follow up guardian message",
    related: "Athena Wang profile",
    owner: "Karen Lau",
    due: "28 Oct",
    status: "Completed",
    mine: true,
    open: "simple",
    page: "Task completed — Follow-up",
  },
]

const PARENT: Task = {
  id: "parent",
  title: "Follow up parent message",
  related: "Emily Chan’s conversation",
  owner: "Karen Lau",
  due: "26 Oct 2026",
  status: "Open",
  mine: true,
  open: "simple",
  instructions: "Confirm the family’s availability and reply in the private conversation.",
  priority: "Normal",
}

export function TasksScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const [tasks, setTasks] = useState<Task[]>(INITIAL)
  const [filter, setFilter] = useState<Filter>("mine")
  const [view, setView] = useState<View>("list")
  const [currentId, setCurrentId] = useState<string>("parent")
  const [simplePage, setSimplePage] = useState("Task details")
  const [draft, setDraft] = useState(PARENT)
  const messages = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/messages` : "/admin/center-crm/setup")
  const promotions = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/promotions` : "/admin/center-crm/setup")

  const rows = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === "mine") return task.mine
      if (filter === "today") return task.due.startsWith("Today")
      if (filter === "overdue") return task.status === "Overdue"
      if (filter === "completed") return task.status === "Completed"
      return true
    })
  }, [filter, tasks])

  const current = tasks.find((task) => task.id === currentId) || draft

  function openTask(task: Task) {
    if (task.open === "none") return
    setCurrentId(task.id)
    setSimplePage(task.page || (task.status === "Completed" ? "Task completed" : "Task details"))
    setView(task.open === "simple" ? "simple" : task.open)
  }

  function saveCreated() {
    const next = { ...draft, id: "parent", open: "simple" as const, mine: true, status: "Open" as const }
    setTasks((prev) => [next, ...prev.filter((task) => task.id !== "parent")])
    setCurrentId("parent")
    setSimplePage("Task created")
    setView("simple")
  }

  function markComplete() {
    setTasks((prev) => prev.map((task) => (task.id === currentId ? { ...task, status: "Completed" } : task)))
    setSimplePage("Task completed")
    setView("simple")
  }

  function reopen() {
    setTasks((prev) => prev.map((task) => (task.id === currentId ? { ...task, status: "Open" } : task)))
    setSimplePage("Task reopened")
    setView("simple")
  }

  if (view === "create" || view === "edit") {
    const editing = view === "edit"
    return (
      <CrmScreen>
        <CrmTitle
          title={tx(zh, editing ? "Edit task" : "Create task", editing ? "編輯任務" : "建立任務")}
          subtitle={tx(zh, "A team reminder links to work; it does not send messages, change schedules or collect payments.", "團隊提醒只連到工作；不會發送訊息、更改時間表或收款。")}
        />
        <section className={`${panel} flex flex-col gap-4`}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Task details", "任務內容")}</h2>
          <Field label={tx(zh, "Task title *", "任務標題 *")}>
            <input className={fieldClass} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
          </Field>
          <Field label={tx(zh, "Assign to *", "指派給 *")}>
            <select className={fieldClass} value={draft.owner} onChange={(event) => setDraft({ ...draft, owner: event.target.value })}>
              <option>Karen Lau</option>
              <option>Athena Wang</option>
              <option>Leo Ho</option>
              <option>Emily Ko</option>
            </select>
          </Field>
          <Field label={tx(zh, "Due date *", "到期日 *")}>
            <input className={fieldClass} value={draft.due} onChange={(event) => setDraft({ ...draft, due: event.target.value })} />
          </Field>
          <Field label={tx(zh, "Priority", "優先次序")}>
            <select className={fieldClass} value={draft.priority || "Normal"} onChange={(event) => setDraft({ ...draft, priority: event.target.value })}>
              <option>Normal</option>
              <option>High</option>
              <option>Medium</option>
            </select>
          </Field>
          <Field label={tx(zh, "Related work", "相關工作")}>
            <input className={fieldClass} value={draft.related} onChange={(event) => setDraft({ ...draft, related: event.target.value })} />
          </Field>
          <Field label={tx(zh, "Instructions", "指示")}>
            <textarea className={areaClass} value={draft.instructions || ""} onChange={(event) => setDraft({ ...draft, instructions: event.target.value })} />
          </Field>
        </section>
        <div className="flex flex-col items-start gap-3">
          <button type="button" className={crmPrimaryBtn} onClick={editing ? () => { setTasks((prev) => prev.map((task) => (task.id === currentId ? { ...task, ...draft } : task))); setView("simple") } : saveCreated}>
            {tx(zh, editing ? "Save task" : "Create task", editing ? "儲存任務" : "建立任務")}
          </button>
          <button type="button" className={crmSecondaryBtn} onClick={() => setView(editing ? "simple" : "list")}>
            {tx(zh, "Cancel", "取消")}
          </button>
        </div>
      </CrmScreen>
    )
  }

  if (view === "mia") {
    return (
      <RichTask
        zh={zh}
        title={tx(zh, "Confirm Mia’s programme slot", "確認 Mia 的課程時段")}
        subtitle={tx(zh, "Manual task · Message thread", "手動任務 · 訊息對話")}
        badge={tx(zh, "Due today", "今天到期")}
        need={tx(zh, "Open the message thread, reply with available programme options and confirm whether Emily wants a place by 15:00 today.", "開啟訊息對話，回覆可選課程，並在今天 15:00 前確認 Emily 是否需要名額。")}
        missedTitle={tx(zh, "If this is missed", "如果錯過")}
        missed={tx(zh, "If missed, the task becomes overdue and the parent message remains unanswered. No programme booking is created automatically.", "如果錯過，任務會逾期，家長訊息仍未回覆。系統不會自動建立課程報名。")}
        action={tx(zh, "Open conversation", "開啟對話")}
        href={messages}
        why={tx(zh, "Karen Lau created this follow-up from a new message thread.", "Karen Lau 從新訊息對話建立此跟進。")}
        owner="Karen Lau"
        due="23 Oct 2026 · 15:00"
        priority="High"
        linked={tx(zh, "Emily Chan · Message thread", "Emily Chan · 訊息對話")}
        completeNote={tx(zh, "Completing the task records the follow-up only. A programme place must still be confirmed from the conversation.", "完成任務只記錄跟進。課程名額仍須在對話中確認。")}
        onBack={() => setView("list")}
        onComplete={() => { setTasks((prev) => prev.map((task) => (task.id === "mia" ? { ...task, status: "Completed" } : task))); setView("list"); setFilter("completed") }}
      />
    )
  }

  if (view === "renew") {
    return (
      <RichTask
        zh={zh}
        title={tx(zh, "Renew Golden Top promotion", "續期 Golden Top 推廣")}
        subtitle={tx(zh, "Manual task · Watercolour marketplace listing", "手動任務 · Watercolour 市集列表")}
        badge={tx(zh, "Due 26 Oct", "10 月 26 日到期")}
        need={tx(zh, "Open Promotions and renew the Golden Top placement before the current 14-day period ends.", "請在目前 14 日檔期結束前開啟推廣並續期 Golden Top。")}
        missedTitle={tx(zh, "If this is missed", "如果錯過")}
        missed={tx(zh, "If it expires, the programme stays published but returns to its normal marketplace ranking.", "如果到期，課程仍會刊登，但會回到一般市集排名。")}
        action={tx(zh, "Open Promotions", "開啟推廣")}
        href={promotions}
        why={tx(zh, "Leo Ho created this reminder after purchasing the current promotion.", "Leo Ho 在購買目前推廣後建立此提醒。")}
        owner="Leo Ho"
        due="26 Oct 2026 · 17:00"
        priority="Medium"
        linked="Watercolour · Golden Top"
        completeNote={tx(zh, "Completing the task does not purchase a promotion. The renewal must still be confirmed in Promotions.", "完成任務不會購買推廣。續期仍須在推廣中確認。")}
        onBack={() => setView("list")}
        onComplete={() => { setTasks((prev) => prev.map((task) => (task.id === "renew" ? { ...task, status: "Completed" } : task))); setView("list"); setFilter("completed") }}
      />
    )
  }

  if (view === "simple") {
    const reopenMode = simplePage === "Task completed" || simplePage === "Task completed — Follow-up"
    return (
      <CrmScreen>
        <CrmTitle
          title={tx(zh, simplePage, simplePage === "Task created" ? "任務已建立" : simplePage === "Task completed" ? "任務已完成" : simplePage === "Task reopened" ? "任務已重開" : simplePage.startsWith("Task completed") ? "任務已完成 — 跟進" : "任務詳情")}
          subtitle={tx(zh, "Manual team task · Completion changes the reminder only.", "手動團隊任務 · 完成只更改提醒。")}
        />
        <section className={panel}>
          <p className="text-[14px] font-[590] leading-5">{tx(zh, "Task", "任務")}</p>
          <h2 className="mt-2 text-[20px] font-[590] leading-[26px]">{current.title}</h2>
          <dl className="mt-4 grid gap-3 text-[14px] leading-5 sm:grid-cols-[160px_1fr]">
            <Row k={tx(zh, "Assigned to", "指派給")} v={current.owner} />
            <Row k={tx(zh, "Due date", "到期日")} v={current.due} />
            <Row k={tx(zh, "Status", "狀態")} v={simplePage === "Task completed" || simplePage === "Task completed — Follow-up" || simplePage === "Task reopened" || simplePage === "Task created" || simplePage === "Task details" ? "Open" : current.status} />
            {current.instructions ? <Row k={tx(zh, "Instructions", "指示")} v={current.instructions} /> : null}
          </dl>
          <button type="button" className={`${crmPrimaryBtn} mt-5`} onClick={reopenMode ? reopen : markComplete}>
            {tx(zh, reopenMode ? "Reopen task" : "Mark as completed", reopenMode ? "重開任務" : "標示為已完成")}
          </button>
        </section>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={crmSecondaryBtn} onClick={() => { setDraft(current); setView("edit") }}>{tx(zh, "Edit task", "編輯任務")}</button>
          <Link href={messages} className={crmSecondaryBtn}>{tx(zh, "Open related conversation", "開啟相關對話")}</Link>
          <button type="button" className={crmSecondaryBtn} onClick={() => setView("list")}>{tx(zh, "Back to tasks", "返回任務")}</button>
        </div>
      </CrmScreen>
    )
  }

  return (
    <CrmScreen>
      <CrmTitle
        title={tx(zh, "Tasks", "任務")}
        subtitle={tx(zh, "Open a task to see its purpose, owner and next action.", "開啟任務以查看用途、負責人及下一步。")}
        action={<button type="button" className={crmSecondaryBtn} onClick={() => { setDraft(PARENT); setView("create") }}>{tx(zh, "Create task", "建立任務")}</button>}
      />
      <SoftTabs
        value={filter}
        onChange={(id) => setFilter(id as Filter)}
        items={[
          { id: "mine", label: tx(zh, "My tasks", "我的任務") },
          { id: "team", label: tx(zh, "All team", "全隊") },
          { id: "today", label: tx(zh, "Due today", "今天到期") },
          { id: "overdue", label: tx(zh, "Overdue", "逾期") },
          { id: "completed", label: tx(zh, "Completed", "已完成") },
        ]}
      />
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Task list", "任務列表")}</h2>
        <ul className="mt-3 flex flex-col">
          {rows.map((task) => (
            <li key={task.id}>
              <button type="button" onClick={() => openTask(task)} className="grid w-full gap-2 py-3 text-left sm:grid-cols-[1.3fr_1fr_0.8fr_0.7fr_0.6fr] sm:items-center">
                <span className="text-[14px] font-[590] leading-5">{task.title}</span>
                <span className="text-[14px] leading-5 text-[#5b716d]">{task.related}</span>
                <span className="text-[14px] leading-5">{task.owner}</span>
                <span className="text-[14px] leading-5">{task.due}</span>
                <span className="text-[14px] leading-5">{task.status}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className={panel}>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Task completion", "完成任務")}</h2>
        <p className="mt-2 text-[14px] leading-5 text-[#5b716d]">
          {tx(zh, "Marking a task complete records that the work was done. Reopen restores it to the task list; it does not change bookings or payments.", "把任務標為完成只記錄工作已做。重開會把它放回任務列表；不會更改報名或付款。")}
        </p>
      </section>
    </CrmScreen>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <>
      <dt className="text-[#5b716d]">{k}</dt>
      <dd>{v}</dd>
    </>
  )
}

function RichTask({
  zh, title, subtitle, badge, need, missedTitle, missed, action, href, why, owner, due, priority, linked, completeNote, onBack, onComplete,
}: {
  zh: boolean
  title: string
  subtitle: string
  badge: string
  need: string
  missedTitle: string
  missed: string
  action: string
  href: string
  why: string
  owner: string
  due: string
  priority: string
  linked: string
  completeNote: string
  onBack: () => void
  onComplete: () => void
}) {
  return (
    <CrmScreen>
      <CrmTitle
        title={title}
        subtitle={subtitle}
        action={
          <div className="flex gap-2">
            <button type="button" className={crmSecondaryBtn} onClick={onBack}>{tx(zh, "Back to tasks", "返回任務")}</button>
            <button type="button" className={crmPrimaryBtn} onClick={onComplete}>{tx(zh, "Mark complete", "標示完成")}</button>
          </div>
        }
      />
      <div className="grid gap-4 xl:grid-cols-2">
        <section className={panel}>
          <span className="inline-flex rounded-full bg-[#fff4df] px-3 py-1 text-[12px] font-[510] text-[#9a6b12]">{badge}</span>
          <h2 className="mt-3 text-[16px] font-[590] leading-[22px]">{tx(zh, "What you need to do", "你需要做的事")}</h2>
          <p className="mt-2 text-[14px] leading-5">{need}</p>
          <Link href={href} className={`${crmPrimaryBtn} mt-4`}>{action}</Link>
          <div className="mt-4 rounded-[18px] border border-[#f3e2b8] p-4">
            <p className="text-[14px] font-[590] text-[#9a6b12]">{missedTitle}</p>
            <p className="mt-1 text-[14px] leading-5">{missed}</p>
          </div>
        </section>
        <section className={panel}>
          <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Why this task exists", "為何有此任務")}</h2>
          <p className="mt-2 text-[14px] leading-5">{why}</p>
          <dl className="mt-4 grid grid-cols-[120px_1fr] gap-y-2 text-[14px] leading-5">
            <Row k={tx(zh, "Owner", "負責人")} v={owner} />
            <Row k={tx(zh, "Due", "到期")} v={due} />
            <Row k={tx(zh, "Priority", "優先次序")} v={priority} />
            <Row k={tx(zh, "Linked record", "相關紀錄")} v={linked} />
          </dl>
          <div className="mt-4 rounded-[18px] bg-[#f7fbfa] p-4">
            <p className="text-[14px] font-[590]">{tx(zh, "Completing the task", "完成任務")}</p>
            <p className="mt-1 text-[14px] leading-5">{completeNote}</p>
          </div>
        </section>
      </div>
    </CrmScreen>
  )
}
