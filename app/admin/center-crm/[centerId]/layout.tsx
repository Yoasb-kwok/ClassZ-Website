import { Suspense } from "react"
import { CenterCrmLayout } from "@/components/admin/center-crm-layout"

export default function CenterCrmScopedLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex h-[100dvh] items-center justify-center bg-[#f5f5f5]">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#0abab5] border-t-transparent" />
        </div>
      }
    >
      <CenterCrmLayout>{children}</CenterCrmLayout>
    </Suspense>
  )
}
