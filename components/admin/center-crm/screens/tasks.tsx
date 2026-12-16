"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useCrmShell } from "@/components/admin/center-crm/workspace-shell"
import { CrmScreen, CrmTitle, Field, SoftTabs, areaClass, crmPrimaryBtn, crmSecondaryBtn, dash, fieldClass, noRecords, panel, tx } from "@/components/admin/center-crm/screens/ui"

type Status = "Open" | "Completed"
type Filter = "mine" | "team" | "today" | "overdue" | "completed"
type View = "list" | "create" | "edit" | "simple"

type Task = {
  id: string
  title: string
  related: string
  owner: string
  due: string
  status: Status
  instructions: string
  priority: string
}

const BLANK: Task = {
  id: "",
  title: "",
  related: "",
  owner: "",
  due: "",
  status: "Open",
  instructions: "",
  priority: "Normal",
}

function show(value: string) {
  return value.trim() || dash
}

export function TasksScreen() {
  const { locale } = useLanguage()
  const zh = locale === "zh-TW"
  const shell = useCrmShell()
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<Filter>("mine")
  const [view, setView] = useState<View>("list")
  const [currentId, setCurrentId] = useState("")
  const [simplePage, setSimplePage] = useState("Task details")
  const [draft, setDraft] = useState<Task>(BLANK)
  const messages = shell.href(shell.centerId ? `/admin/center-crm/${shell.centerId}/module/messages` : "/admin/center-crm/setup")
  const current = tasks.find((task) => task.id === currentId) || draft

  const rows = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === "today" || filter === "overdue") return false
      if (filter === "completed") return task.status === "Completed"
      return true
    })
  }, [filter, tasks])

  function saveCreated() {
    const next = { ...draft, id: `task-${Date.now()}`, status: "Open" as const }
    setTasks((prev) => [next, ...prev])
    setCurrentId(next.id)
    setSimplePage("Task created")
    setView("simple")
  }

  function markComplete() {
    setTasks((prev) => prev.map((task) => (task.id === currentId ? { ...task, status: "Completed" } : task)))
    setSimplePage("Task completed")
  }

  function reopen() {
    setTasks((prev) => prev.map((task) => (task.id === currentId ? { ...task, status: "Open" } : task)))
    setSimplePage("Task reopened")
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
            <input className={fieldClass} value={draft.owner} onChange={(event) => setDraft({ ...draft, owner: event.target.value })} />
          </Field>
          <Field label={tx(zh, "Due date *", "到期日 *")}>
            <input className={fieldClass} value={draft.due} onChange={(event) => setDraft({ ...draft, due: event.target.value })} />
          </Field>
          <Field label={tx(zh, "Priority", "優先次序")}>
            <select className={fieldClass} value={draft.priority} onChange={(event) => setDraft({ ...draft, priority: event.target.value })}>
              <option>Normal</option>
              <option>High</option>
              <option>Medium</option>
            </select>
          </Field>
          <Field label={tx(zh, "Related work", "相關工作")}>
            <input className={fieldClass} value={draft.related} onChange={(event) => setDraft({ ...draft, related: event.target.value })} />
          </Field>
          <Field label={tx(zh, "Instructions", "指示")}>
            <textarea className={areaClass} value={draft.instructions} onChange={(event) => setDraft({ ...draft, instructions: event.target.value })} />
          </Field>
        </section>
        <div className="flex flex-col items-start gap-3">
          <button
            type="button"
            className={crmPrimaryBtn}
            onClick={editing ? () => { setTasks((prev) => prev.map((task) => (task.id === currentId ? { ...task, ...draft, id: currentId } : task))); setView("simple") } : saveCreated}
          >
            {tx(zh, editing ? "Save task" : "Create task", editing ? "儲存任務" : "建立任務")}
          </button>
          <button type="button" className={crmSecondaryBtn} onClick={() => setView(editing ? "simple" : "list")}>
            {tx(zh, "Cancel", "取消")}
          </button>
        </div>
      </CrmScreen>
    )
  }

  if (view === "simple") {
    const reopenMode = simplePage === "Task completed" || simplePage === "Task completed — Follow-up" || current.status === "Completed"
    const pageTitle = simplePage === "Task created"
      ? tx(zh, "Task created", "任務已建立")
      : simplePage === "Task completed"
        ? tx(zh, "Task completed", "任務已完成")
        : simplePage === "Task reopened"
          ? tx(zh, "Task reopened", "任務已重開")
          : simplePage === "Task completed — Follow-up"
            ? tx(zh, "Task completed — Follow-up", "任務已完成 — 跟進")
            : tx(zh, "Task details", "任務詳情")
    return (
      <CrmScreen>
        <CrmTitle title={pageTitle} subtitle={tx(zh, "Manual team task · Completion changes the reminder only.", "手動團隊任務 · 完成只更改提醒。")} />
        <section className={panel}>
          <p className="text-[14px] font-[590] leading-5">{tx(zh, "Task", "任務")}</p>
          <h2 className="mt-2 text-[20px] font-[590] leading-[26px]">{show(current.title)}</h2>
          <dl className="mt-4 grid gap-3 text-[14px] leading-5 sm:grid-cols-[160px_1fr]">
            <dt className="text-[#5b716d]">{tx(zh, "Assigned to", "指派給")}</dt><dd>{show(current.owner)}</dd>
            <dt className="text-[#5b716d]">{tx(zh, "Due date", "到期日")}</dt><dd>{show(current.due)}</dd>
            <dt className="text-[#5b716d]">{tx(zh, "Status", "狀態")}</dt><dd>{current.status}</dd>
            <dt className="text-[#5b716d]">{tx(zh, "Instructions", "指示")}</dt><dd>{show(current.instructions)}</dd>
          </dl>
          <button type="button" className={`${crmPrimaryBtn} mt-5`} onClick={reopenMode && simplePage !== "Task reopened" ? reopen : markComplete}>
            {tx(zh, reopenMode && simplePage !== "Task reopened" ? "Reopen task" : "Mark as completed", reopenMode && simplePage !== "Task reopened" ? "重開任務" : "標示為已完成")}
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
        action={<button type="button" className={crmSecondaryBtn} onClick={() => { setDraft(BLANK); setView("create") }}>{tx(zh, "Create task", "建立任務")}</button>}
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
        {rows.length === 0 ? <p className="mt-3 text-[14px] leading-5 text-[#5b716d]">{noRecords(zh)}</p> : (
          <ul className="mt-3 flex flex-col">
            {rows.map((task) => (
              <li key={task.id}>
                <button type="button" onClick={() => { setCurrentId(task.id); setSimplePage(task.status === "Completed" ? "Task completed — Follow-up" : "Task details"); setView("simple") }} className="grid w-full gap-2 py-3 text-left sm:grid-cols-[1.3fr_1fr_0.8fr_0.7fr_0.6fr] sm:items-center">
                  <span className="text-[14px] font-[590] leading-5">{show(task.title)}</span>
                  <span className="text-[14px] leading-5 text-[#5b716d]">{show(task.related)}</span>
                  <span className="text-[14px] leading-5">{show(task.owner)}</span>
                  <span className="text-[14px] leading-5">{show(task.due)}</span>
                  <span className="text-[14px] leading-5">{task.status}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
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
