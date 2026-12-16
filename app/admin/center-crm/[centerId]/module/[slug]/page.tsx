"use client"

import { Suspense, type ComponentType } from "react"
import { useParams } from "next/navigation"
import { CrmPendingScreen } from "@/components/admin/center-crm/pending-screen"
import { BusinessOverview } from "@/components/admin/center-crm/screens/business-overview"
import { CentresScreen } from "@/components/admin/center-crm/screens/centres"
import { CentreProfileScreen } from "@/components/admin/center-crm/screens/centre-profile"
import { EnrolmentsScreen } from "@/components/admin/center-crm/screens/enrolments"
import { HelpScreen } from "@/components/admin/center-crm/screens/help-support"
import { NotificationsScreen } from "@/components/admin/center-crm/screens/notifications"
import { PaymentsScreen } from "@/components/admin/center-crm/screens/payments"
import { PlanBillingScreen } from "@/components/admin/center-crm/screens/plan-billing"
import { PromotionsScreen } from "@/components/admin/center-crm/screens/promotions"
import { SettingsScreen } from "@/components/admin/center-crm/screens/settings-screens"
import { TasksScreen } from "@/components/admin/center-crm/screens/tasks"
import { TeachingModeScreen } from "@/components/admin/center-crm/screens/teaching-mode"

const SCREENS: Record<string, ComponentType> = {
  business: BusinessOverview,
  notifications: NotificationsScreen,
  enrolments: EnrolmentsScreen,
  tasks: TasksScreen,
  payments: PaymentsScreen,
  plan: PlanBillingScreen,
  promotions: PromotionsScreen,
  centres: CentresScreen,
  profile: CentreProfileScreen,
  settings: SettingsScreen,
  help: HelpScreen,
  "teaching-mode": TeachingModeScreen,
}

function ModuleBody() {
  const params = useParams()
  const slug = String(params?.slug || "")
  const Screen = SCREENS[slug]
  if (!Screen) return <CrmPendingScreen slug={slug} />
  return <Screen />
}

export default function CenterCrmModulePage() {
  return (
    <Suspense fallback={null}>
      <ModuleBody />
    </Suspense>
  )
}
