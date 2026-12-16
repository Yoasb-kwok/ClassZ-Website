"use client"

import { useEffect, useMemo, useState } from "react"
import { Plus } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { CompactFooter } from "@/components/member/chrome"
import { rememberSurface } from "@/lib/classz-site"
import { useLanguage } from "@/components/language-provider"
import en from "@/locales/en.json"
import zhTW from "@/locales/zh-TW.json"
import type { FaqItemBlock } from "@/lib/site-pages"

const PARENTS = [
  ["registerEnroll", "How do I register and enroll my child in a class?"],
  ["viewPerformance", "How can I view my child’s performance or progress?"],
  ["subscription", "Do I need a subscription to use ClassZ?"],
  ["zing", "What is Zing and how does it work?"],
  ["refund", "What happens if a class is cancelled or I need a refund?"],
  ["badWeather", "What happens during bad weather (typhoons, heavy rain)?"],
  ["sen", "Do centres support SEN (Special Educational Needs) students?"],
  ["multipleChildren", "Can I enroll multiple children under one account?"],
  ["classPhotos", "Where can I see my child’s class photos?"],
  ["contactHelp", "How can I contact a centre or get help?"],
] as const

const CENTRES = [
  ["pricing", "Does ClassZ charge centres?"],
  ["payment", "How do parents pay for classes? Are offline payments allowed?"],
  ["mandatoryFeedback", "Are lesson photos and performance feedback mandatory after every class?"],
  ["editSchedule", "Can I edit or update a class schedule after posting?"],
  ["registerCentre", "How do I register my centre and get listed on ClassZ?"],
  ["accountTypes", "What can Boss, Manager and Coach accounts do?"],
  ["multipleBranches", "Can bosses and managers manage multiple branches or locations?"],
  ["profileInfo", "What information is required to set up my centre profile?"],
  ["badWeatherCentres", "What are the bad-weather arrangements for centres?"],
  ["goodFit", "Is my centre a good fit for ClassZ?"],
  ["payouts", "How do I make sure payouts are released without penalties?"],
] as const

function plain(value: string) {
  return value.replace(/\[([^\]]+)\]/g, "$1")
}

function linesFrom(node: unknown): string[] {
  if (!node || typeof node !== "object") return []
  const record = node as Record<string, unknown>
  const out: string[] = []
  for (const key of ["a1", "a2", "a3", "a4", "a5", "note", "checklistTitle"]) {
    if (typeof record[key] === "string") out.push(plain(record[key] as string))
  }
  const bullets = record.bullets
  if (Array.isArray(bullets)) {
    for (const item of bullets) {
      if (typeof item === "string") out.push(plain(item))
      else if (item && typeof item === "object" && typeof (item as { text?: string }).text === "string") {
        out.push(plain((item as { text: string }).text))
      }
    }
  }
  const checklist = record.checklistBullets
  if (Array.isArray(checklist)) {
    for (const item of checklist) {
      if (item && typeof item === "object" && typeof (item as { text?: string }).text === "string") {
        out.push(plain((item as { text: string }).text))
      }
    }
  }
  const rows = record.weatherRows
  if (Array.isArray(rows)) {
    for (const row of rows) {
      if (row && typeof row === "object") {
        const signal = (row as { signal?: string }).signal
        const arrangement = (row as { arrangement?: string }).arrangement
        if (signal && arrangement) out.push(`${signal} — ${arrangement}`)
      }
    }
  }
  const weatherNotes = record.weatherNotes
  if (Array.isArray(weatherNotes)) {
    for (const note of weatherNotes) if (typeof note === "string") out.push(plain(note))
  }
  const classzBullets = record.classzBullets
  if (Array.isArray(classzBullets)) {
    for (const note of classzBullets) if (typeof note === "string") out.push(plain(note))
  }
  const sections = record.sections
  if (sections && typeof sections === "object") {
    for (const section of Object.values(sections as Record<string, unknown>)) {
      out.push(...linesFrom(section))
    }
  }
  if (typeof record.title === "string") out.unshift(plain(record.title))
  return out
}

function norm(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "")
}

export function FaqsPageContent({
  items,
  audience = "parent",
}: {
  items: FaqItemBlock[]
  intro?: string | null
  audience?: string
}) {
  const { locale } = useLanguage()
  const pack = String(locale).startsWith("zh") ? zhTW : en
  const faqs = (pack as { faqsPage: { parents: Record<string, unknown>; centres: Record<string, unknown> } }).faqsPage
  const initial = audience === "centre" ? "centre" : "parent"
  const [tab, setTab] = useState<"parent" | "centre">(initial)
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => {
    rememberSurface("school")
  }, [])

  const list = useMemo(() => {
    const source = tab === "parent" ? PARENTS : CENTRES
    const bucket = tab === "parent" ? faqs.parents : faqs.centres
    return source.map(([key, question]) => {
      const cms = items.find((item) => {
        const q = norm(item.question || "")
        const target = norm(question)
        return q && (q.includes(target.slice(0, 24)) || target.includes(q.slice(0, 24)))
      })
      const answerHtml = cms?.answer_html?.trim()
      const localeLines = linesFrom(bucket[key])
      return { key, question, answerHtml, localeLines }
    })
  }, [tab, items, faqs])

  return (
    <main className="flex min-h-screen flex-col bg-white text-[#222]">
      <Navbar />
      <div className="relative overflow-hidden px-6 pb-8 pt-16 text-center md:px-20">
        <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-[#0ABAB5] opacity-30 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#FFE000] opacity-30 blur-3xl" />
        <h1 className="relative text-4xl font-[510] leading-tight text-[#222] md:text-[72px]">Frequently asked questions</h1>
        <p className="relative mx-auto mt-6 max-w-3xl text-xl text-[#5E5E5E]">Browse answers for parents and learning centres.</p>
        <div className="relative mx-auto mt-6 flex w-full max-w-[1280px] gap-3">
          <button
            type="button"
            onClick={() => {
              setTab("parent")
              setOpen(null)
            }}
            className={`flex h-[52px] flex-1 items-center justify-center rounded-full px-4 text-base font-medium ${
              tab === "parent" ? "bg-[#0ABAB5] text-white" : "border-2 border-[#18191B] bg-white text-[#222]"
            }`}
          >
            Parent
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("centre")
              setOpen(null)
            }}
            className={`flex h-[52px] flex-1 items-center justify-center rounded-full px-4 text-base font-medium ${
              tab === "centre" ? "bg-[#0ABAB5] text-white" : "border-2 border-[#18191B] bg-white text-[#222]"
            }`}
          >
            Centre
          </button>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#F8F9FA] px-6 py-16 md:px-36">
        <div className="pointer-events-none absolute right-10 top-24 h-72 w-72 rounded-full bg-[#0ABAB5] opacity-25 blur-3xl" />
        <div className="relative mb-8">
          <h2 className="text-4xl font-[510] text-[#222]">
            {tab === "parent" ? "Questions from parents" : "Questions from learning centres"}
          </h2>
          <p className="mt-2 text-base text-[#5E5E5E]">Choose a question to view its answer.</p>
        </div>
        <div className="relative flex flex-col gap-3">
          {list.map((item) => {
            const expanded = open === item.key
            return (
              <div key={item.key} className="rounded-3xl bg-white px-8 py-7">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : item.key)}
                  className="flex w-full items-center gap-6 text-left"
                >
                  <span className="flex-1 text-xl font-[510] leading-7 text-[#222]">{item.question}</span>
                  <Plus className={`size-6 shrink-0 text-[#0ABAB5] ${expanded ? "rotate-45" : ""}`} strokeWidth={1.75} />
                </button>
                {expanded ? (
                  <div className="mt-4 space-y-3 text-base leading-6 text-[#222]">
                    {item.answerHtml ? (
                      <div dangerouslySetInnerHTML={{ __html: item.answerHtml }} />
                    ) : (
                      item.localeLines.map((line) => <p key={line}>{line}</p>)
                    )}
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </section>
      <CompactFooter />
    </main>
  )
}
