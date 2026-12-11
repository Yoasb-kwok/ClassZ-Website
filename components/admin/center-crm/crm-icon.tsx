/** Nav icons exported from CRM / Workspace navigation (7084:7273). Mask keeps currentColor. */
export function CrmIcon({ name, className = "size-5" }: { name: string; className?: string }) {
  const url = `/center-crm/${name}.svg`
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        maskImage: `url(${url})`,
        WebkitMaskImage: `url(${url})`,
        maskRepeat: "no-repeat",
        maskPosition: "center",
        maskSize: "contain",
      }}
    />
  )
}
