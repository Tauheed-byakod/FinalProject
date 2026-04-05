"use client"

import { useState } from "react"
import { AlertsLogs } from "@/components/dashboard/alerts-logs"
import { DispatchMap } from "@/components/dashboard/dispatch-map"
import { EmergencyIntake } from "@/components/dashboard/emergency-intake"
import { DashboardHeader } from "@/components/dashboard/header"
import { HospitalReadiness } from "@/components/dashboard/hospital-readiness"
import { MobileNav } from "@/components/dashboard/mobile-nav"
import { RouteComparison } from "@/components/dashboard/route-comparison"
import { Sidebar } from "@/components/dashboard/sidebar"

export default function SynapTriageDashboard() {
  const [activeScreen, setActiveScreen] = useState("intake")

  const renderContent = () => {
    switch (activeScreen) {
      case "intake":
        return <EmergencyIntake />
      case "map":
        return <DispatchMap />
      case "routes":
        return <RouteComparison />
      case "hospital":
        return <HospitalReadiness />
      case "alerts":
        return <AlertsLogs />
      default:
        return <EmergencyIntake />
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <DashboardHeader />

      <div className="flex flex-1">
        <Sidebar activeScreen={activeScreen} onScreenChange={setActiveScreen} />

        <main className="flex-1 overflow-auto p-4 pb-24 lg:p-6 lg:pb-6">
          {renderContent()}
        </main>
      </div>

      <MobileNav activeScreen={activeScreen} onScreenChange={setActiveScreen} />
    </div>
  )
}
