"use client"

import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  Building2,
  ClipboardList,
  Map,
  Route,
} from "lucide-react"

interface MobileNavProps {
  activeScreen: string
  onScreenChange: (screen: string) => void
}

const navItems = [
  { id: "intake", label: "Intake", icon: ClipboardList },
  { id: "map", label: "Map", icon: Map },
  { id: "routes", label: "Routes", icon: Route },
  { id: "hospital", label: "Hospital", icon: Building2 },
  { id: "alerts", label: "Alerts", icon: AlertTriangle },
]

export function MobileNav({ activeScreen, onScreenChange }: MobileNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-sidebar/95 backdrop-blur-lg lg:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeScreen === item.id

          return (
            <button
              key={item.id}
              onClick={() => onScreenChange(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg px-3 py-2 transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                  isActive ? "bg-primary/20" : ""
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && (
                <div className="h-1 w-1 rounded-full bg-primary" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
