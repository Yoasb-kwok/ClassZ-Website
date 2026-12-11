export const crmCard =
  "rounded-[24px] border border-[#d9e6e3] bg-white shadow-[0_4px_8px_#1a403b0d]"

export const crmPrimaryBtn =
  "inline-flex h-10 items-center justify-center rounded-[18px] bg-[#172d2c] px-4 text-[14px] font-[590] leading-5 text-white hover:bg-[#203331]"

export const crmSecondaryBtn =
  "inline-flex h-10 items-center justify-center rounded-[18px] border border-[#d9e6e3] bg-white px-4 text-[14px] font-[590] leading-5 text-[#18302e] hover:bg-[#f7fbfa]"

export const crmCanvas =
  "relative min-h-full bg-[#f5f5f5] text-[#18302e]"

export function CrmPageFade() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[180px] bg-gradient-to-b from-[#ecf3f3] to-[#f5f5f5]"
    />
  )
}
