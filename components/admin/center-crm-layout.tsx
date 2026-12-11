"use client"

import { CrmWorkspaceShell } from "@/components/admin/center-crm/workspace-shell"

export function CenterCrmLayout({ children }: { children: React.ReactNode }) {
  return <CrmWorkspaceShell mode="workspace">{children}</CrmWorkspaceShell>
}
