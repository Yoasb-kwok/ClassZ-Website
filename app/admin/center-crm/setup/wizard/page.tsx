"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { CrmWorkspaceShell } from "@/components/admin/center-crm/workspace-shell"
import { SetupWizard } from "@/components/admin/center-crm/screens/setup-wizard"

function Wizard() {
  const step = useSearchParams().get("step") || "contact"
  return (
    <CrmWorkspaceShell mode="setup">
      <SetupWizard initial={step} />
    </CrmWorkspaceShell>
  )
}

export default function CenterCrmSetupWizardPage() {
  return (
    <Suspense fallback={null}>
      <Wizard />
    </Suspense>
  )
}
