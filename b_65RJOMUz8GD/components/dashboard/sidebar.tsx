"use client"

import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  Building2,
  ClipboardList,
  Map,
  Route,
  FileText,
} from "lucide-react"

interface SidebarProps {
  activeScreen: string
  onScreenChange: (screen: string) => void
}

const navItems = [
  {
    id: "intake",
    label: "Emergency Intake",
    icon: ClipboardList,
    description: "Patient triage",
  },
  {
    id: "map",
    label: "Dispatch Map",
    icon: Map,
    description: "Live routing",
  },
  {
    id: "routes",
    label: "Route Intelligence",
    icon: Route,
    description: "Compare paths",
  },
  {
    id: "hospital",
    label: "Hospital Readiness",
    icon: Building2,
    description: "Facility status",
  },
  {
    id: "alerts",
    label: "Alerts / Logs",
    icon: AlertTriangle,
    description: "System events",
  },
]

export function Sidebar({ activeScreen, onScreenChange }: SidebarProps) {
  return (
    <aside className="hidden w-64 flex-shrink-0 border-r border-border bg-sidebar lg:block">
      <div className="flex h-full flex-col">
        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeScreen === item.id

            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-200",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-md transition-colors",
                    isActive
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary text-muted-foreground group-hover:bg-muted group-hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex flex-col">
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isActive ? "text-primary" : ""
                    )}
                  >
                    {item.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {item.description}
                  </span>
                </div>
                {isActive && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                )}
              </button>
            )
          })}
        </nav>

        {/* System Stats */}
        <div className="border-t border-border p-4">
          <div className="rounded-lg bg-secondary/30 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Active Incidents</span>
              <span className="font-mono font-semibold text-warning">12</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Ambulances Online</span>
              <span className="font-mono font-semibold text-success">24</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Hospital Capacity</span>
              <span className="font-mono font-semibold text-primary">78%</span>
            </div>
          </div>
        </div>

        {/* Documentation Link */}
        <div className="border-t border-border p-3">
          <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
            <FileText className="h-4 w-4" />
            <span className="text-sm">Documentation</span>
          </button>
        </div>
      </div>
    </aside>
  )
}
