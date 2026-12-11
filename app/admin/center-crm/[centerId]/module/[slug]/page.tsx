"use client"

import { Suspense } from "react"
import { useParams } from "next/navigation"
import { CrmPendingScreen } from "@/components/admin/center-crm/pending-screen"

function PendingModule() {
  const params = useParams()
  return <CrmPendingScreen slug={String(params?.slug || "")} />
}

export default function CenterCrmModulePage() {
  return (
    <Suspense fallback={null}>
      <PendingModule />
    </Suspense>
  )
}
