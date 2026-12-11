import { Suspense } from "react"
import { SetupFirstCentre } from "@/components/admin/center-crm/daily-overview"
import { CrmWorkspaceShell } from "@/components/admin/center-crm/workspace-shell"

export default function CenterCrmSetupPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-[100dvh] items-center justify-center bg-[#f5f5f5]">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#0abab5] border-t-transparent" />
        </div>
      }
    >
      <CrmWorkspaceShell mode="setup">
        <SetupFirstCentre />
      </CrmWorkspaceShell>
    </Suspense>
  )
}
