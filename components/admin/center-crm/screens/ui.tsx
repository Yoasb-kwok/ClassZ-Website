"use client"

import { useState } from "react"
import { CrmPageFade, crmCanvas, crmPrimaryBtn, crmSecondaryBtn } from "@/components/admin/center-crm/crm-ui"

export { crmPrimaryBtn, crmSecondaryBtn }

export function tx(zh: boolean, en: string, zhText: string) {
  return zh ? zhText : en
}

export function CrmScreen({ children }: { children: React.ReactNode }) {
  return (
    <div className={crmCanvas}>
      <CrmPageFade />
      <div className="relative mx-auto flex w-full max-w-[1176px] flex-col gap-4 px-6 py-6">{children}</div>
    </div>
  )
}

export function CrmTitle({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: React.ReactNode
}) {
  return (
    <header className="flex flex-wrap items-start gap-3">
      <div className="min-w-0 flex-1">
        <h1 className="text-[28px] font-[590] leading-[34px]">{title}</h1>
        {subtitle ? <p className="mt-0.5 text-[14px] leading-5 text-[#5b716d]">{subtitle}</p> : null}
      </div>
      {action}
    </header>
  )
}

export const panel = "rounded-[24px] bg-white p-5 shadow-[0_8px_10px_#1f24241a]"
export const metricCard = "flex min-h-[132px] flex-col gap-2.5 rounded-[14px] bg-white p-5 shadow-[0_8px_10px_#1f24241a]"

export const fieldClass =
  "h-11 w-full rounded-full border border-[#d9e6e3] bg-white px-4 text-[14px] leading-5 text-[#18302e] outline-none"
export const areaClass =
  "min-h-[96px] w-full rounded-[18px] border border-[#d9e6e3] bg-white px-4 py-3 text-[14px] leading-5 text-[#18302e] outline-none"

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-[14px] leading-5 text-[#18302e]">
      <span>{label}</span>
      {children}
    </label>
  )
}

export function SolidTabs({
  items,
  value,
  onChange,
}: {
  items: { id: string; label: string }[]
  value: string
  onChange: (id: string) => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const on = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`h-10 rounded-full px-4 text-[14px] font-[590] leading-5 ${
              on ? "bg-[#172d2c] text-white" : "border border-[#d9e6e3] bg-white text-[#18302e]"
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export function SoftTabs({
  items,
  value,
  onChange,
}: {
  items: { id: string; label: string }[]
  value: string
  onChange: (id: string) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      {items.map((item) => {
        const on = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`rounded-full px-4 py-2 text-[14px] leading-5 ${
              on ? "bg-white font-[590] shadow-[0_4px_8px_#1a403b0d]" : "font-[510] text-[#18302e]"
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export function MintTabs({
  items,
  value,
  onChange,
}: {
  items: { id: string; label: string }[]
  value: string
  onChange: (id: string) => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const on = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`h-9 rounded-full px-4 text-[14px] font-[510] leading-5 ${
              on ? "bg-[#cfece5] text-[#18302e]" : "border border-[#d9e6e3] bg-white text-[#18302e]"
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export function Bars({ heights, barClass = "w-7" }: { heights: number[]; barClass?: string }) {
  return (
    <div className="flex h-[210px] items-end gap-3.5">
      {heights.map((height, index) => (
        <div key={index} className={`${barClass} rounded-[6px] bg-[#0abab5]`} style={{ height }} />
      ))}
    </div>
  )
}

export type CentrePhoto = { src: string; name: string }

export const CENTRE_PHOTOS: CentrePhoto[] = [
  { src: "/center-crm/photo-1.jpg", name: "Cover · Photo 1.jpg" },
  { src: "/center-crm/photo-2.jpg", name: "Photo 2.jpg" },
  { src: "/center-crm/photo-3.jpg", name: "Photo 3.jpg" },
  { src: "/center-crm/photo-4.jpg", name: "Photo 4.jpg" },
]

export function PhotoGallery({ zh }: { zh: boolean }) {
  const [photos, setPhotos] = useState(CENTRE_PHOTOS)
  const [selected, setSelected] = useState(0)

  function move(index: number, dir: -1 | 1) {
    const next = index + dir
    if (next < 0 || next >= photos.length) return
    const copy = photos.slice()
    const [item] = copy.splice(index, 1)
    copy.splice(next, 0, item)
    setPhotos(copy)
    setSelected(next)
  }

  function onUpload(files: FileList | null) {
    const file = files?.[0]
    if (!file) return
    const jpeg = file.type === "image/jpeg" || /\.jpe?g$/i.test(file.name)
    if (!jpeg || file.size > 2 * 1024 * 1024) return
    const url = URL.createObjectURL(file)
    setPhotos((prev) => [...prev, { src: url, name: file.name }])
  }

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h2 className="text-[16px] font-[590] leading-[22px]">{tx(zh, "Photos", "相片")}</h2>
        <p className="mt-1 text-[14px] leading-5 text-[#5b716d]">
          {tx(zh, "Upload your centre photos together. The first photo becomes the marketplace cover.", "請一次上傳中心相片。第一張會成為市集封面。")}
        </p>
      </div>
      <label className={`${crmPrimaryBtn} w-fit cursor-pointer`}>
        {tx(zh, "Upload photos", "上傳相片")}
        <input type="file" accept="image/jpeg,.jpg,.jpeg" className="sr-only" onChange={(event) => onUpload(event.target.files)} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {photos.map((photo, index) => (
          <div key={`${photo.src}-${index}`} className="min-w-0">
            <button type="button" onClick={() => setSelected(index)} className="block w-full text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt=""
                className={`h-[148px] w-full rounded-[12px] object-cover ${selected === index ? "ring-2 ring-[#0abab5]" : ""}`}
              />
            </button>
            <p className="mt-2 truncate text-[14px] font-[590] leading-5">{index === 0 ? `${tx(zh, "Cover · ", "封面 · ")}${photo.name.replace(/^Cover · /, "")}` : photo.name.replace(/^Cover · /, "")}</p>
            <p className="text-[12px] leading-4 text-[#5b716d]">{tx(zh, "JPG · Drag to move earlier", "JPG · 拖曳可提前")}</p>
            <div className="mt-2 flex gap-2">
              <button type="button" className={crmSecondaryBtn} onClick={() => move(index, -1)}>
                {tx(zh, "← Move left", "← 左移")}
              </button>
              <button type="button" className={crmSecondaryBtn} onClick={() => move(index, 1)}>
                {tx(zh, "Move right →", "右移 →")}
              </button>
            </div>
          </div>
        ))}
      </div>
      <button type="button" className={`${crmSecondaryBtn} w-fit`} onClick={() => setPhotos([])}>
        {tx(zh, "Remove all photos", "移除全部相片")}
      </button>
      <p className="text-[12px] leading-4 text-[#5b716d]">
        {tx(zh, "Select a thumbnail to preview. Drag photos or use Move left / Move right to reorder them.", "選擇縮圖以預覽。拖曳相片，或使用左移／右移來排序。")}
      </p>
    </div>
  )
}
