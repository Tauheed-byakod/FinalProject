"use client"

import { useEffect, useState } from "react"
import { Activity, Bell, ChevronDown, MapPin, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function DashboardHeader() {
  const [currentTime, setCurrentTime] = useState("")
  const [currentDate, setCurrentDate] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const updateDateTime = () => {
      const now = new Date()

      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      )

      setCurrentDate(
        now.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      )
    }

    updateDateTime()
    const interval = setInterval(updateDateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <header className="sticky top-0 z-50 glass-card border-b border-border">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Logo & System Status */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Activity className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-success animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-foreground">
                SynapTriage
              </span>
              <span className="text-xs text-muted-foreground">
                Emergency Command
              </span>
            </div>
          </div>

          <Badge
            variant="outline"
            className="ml-4 hidden border-success/30 bg-success/10 text-success sm:flex"
          >
            <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            System Live
          </Badge>
        </div>

        {/* Center Info */}
        <div className="hidden items-center gap-6 lg:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <MapPin className="h-4 w-4 text-primary" />
                <span>Metro City Central</span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-48">
              <DropdownMenuItem>Metro City Central</DropdownMenuItem>
              <DropdownMenuItem>North District</DropdownMenuItem>
              <DropdownMenuItem>South Harbor Zone</DropdownMenuItem>
              <DropdownMenuItem>East Industrial</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-1.5">
            <span className="text-xs text-muted-foreground">Incident</span>
            <span className="font-mono text-sm font-semibold text-primary">
              #EMC-2024-8847
            </span>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <div className="hidden flex-col items-end md:flex">
            <span className="font-mono text-sm font-semibold text-foreground" suppressHydrationWarning>
              {mounted ? currentTime : "00:00:00"}
            </span>
            <span className="text-xs text-muted-foreground" suppressHydrationWarning>
              {mounted ? currentDate : "Loading..."}
            </span>
          </div>

          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-critical animate-pulse" />
          </Button>

          <div className="flex items-center gap-2 rounded-full bg-secondary/50 py-1 pl-1 pr-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-primary">
              <User className="h-4 w-4" />
            </div>
            <div className="hidden flex-col md:flex">
              <span className="text-xs font-medium text-foreground">
                Dr. Chen
              </span>
              <span className="text-[10px] text-muted-foreground">
                Lead Dispatcher
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}