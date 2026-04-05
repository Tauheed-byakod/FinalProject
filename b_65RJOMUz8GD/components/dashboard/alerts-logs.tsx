"use client"

import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Bell,
  Building2,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Radio,
  Truck,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface AlertItemProps {
  type: "critical" | "warning" | "info" | "success"
  title: string
  description: string
  time: string
  icon: React.ElementType
}

function AlertItem({
  type,
  title,
  description,
  time,
  icon: Icon,
}: AlertItemProps) {
  const getTypeStyles = () => {
    switch (type) {
      case "critical":
        return {
          bg: "bg-critical/10",
          border: "border-critical/30",
          icon: "text-critical",
          dot: "bg-critical",
        }
      case "warning":
        return {
          bg: "bg-warning/10",
          border: "border-warning/30",
          icon: "text-warning",
          dot: "bg-warning",
        }
      case "info":
        return {
          bg: "bg-primary/10",
          border: "border-primary/30",
          icon: "text-primary",
          dot: "bg-primary",
        }
      case "success":
        return {
          bg: "bg-success/10",
          border: "border-success/30",
          icon: "text-success",
          dot: "bg-success",
        }
    }
  }

  const styles = getTypeStyles()

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-lg border p-3",
        styles.bg,
        styles.border
      )}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary",
          styles.icon
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="font-medium text-sm text-foreground">{title}</div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
            <div className={cn("h-1.5 w-1.5 rounded-full animate-pulse", styles.dot)} />
            {time}
          </div>
        </div>
        <div className="mt-1 text-xs text-muted-foreground">{description}</div>
      </div>
    </div>
  )
}

interface LogEntryProps {
  action: string
  details: string
  time: string
  user?: string
}

function LogEntry({ action, details, time, user }: LogEntryProps) {
  return (
    <div className="flex items-start gap-3 border-b border-border py-3 last:border-0">
      <div className="flex h-2 w-2 mt-1.5 shrink-0 rounded-full bg-muted-foreground" />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="text-sm text-foreground">
            <span className="font-medium">{action}</span>
            {user && (
              <span className="text-muted-foreground"> by {user}</span>
            )}
          </div>
          <span className="text-xs text-muted-foreground shrink-0 font-mono">
            {time}
          </span>
        </div>
        <div className="mt-0.5 text-xs text-muted-foreground">{details}</div>
      </div>
    </div>
  )
}

export function AlertsLogs() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            System Alerts & Activity Logs
          </h2>
          <p className="text-sm text-muted-foreground">
            Real-time monitoring of dispatch events and system alerts
          </p>
        </div>
        <Badge
          variant="outline"
          className="border-critical/30 bg-critical/10 text-critical"
        >
          <Bell className="mr-1 h-3 w-3" />3 Active Alerts
        </Badge>
      </div>

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList className="bg-secondary/50">
          <TabsTrigger value="alerts" className="gap-2">
            <AlertTriangle className="h-4 w-4" />
            Active Alerts
          </TabsTrigger>
          <TabsTrigger value="logs" className="gap-2">
            <Activity className="h-4 w-4" />
            Activity Logs
          </TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="mt-4 space-y-4">
          {/* Critical Alerts */}
          <Card className="glass-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-critical/20">
                  <AlertCircle className="h-4 w-4 text-critical" />
                </div>
                Critical Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <AlertItem
                type="critical"
                title="Time-Critical Patient Transport"
                description="Stroke patient EMC-2024-8847 requires immediate attention. tPA window closing in 3h 15m."
                time="Just now"
                icon={Clock}
              />
              <AlertItem
                type="critical"
                title="Green Corridor Activated"
                description="Priority signal clearance enabled for Ambulance EMC-042 en route to Metro General Hospital."
                time="2 min ago"
                icon={Zap}
              />
            </CardContent>
          </Card>

          {/* Warning Alerts */}
          <Card className="glass-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-warning/20">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                </div>
                Warnings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <AlertItem
                type="warning"
                title="High ICU Capacity"
                description="North District Hospital ICU at 85% capacity. Consider alternate routing for critical patients."
                time="12 min ago"
                icon={Building2}
              />
              <AlertItem
                type="warning"
                title="Traffic Congestion Detected"
                description="Heavy traffic on Highway 101. AI rerouting affected ambulances via alternate routes."
                time="18 min ago"
                icon={MapPin}
              />
            </CardContent>
          </Card>

          {/* Info & Success */}
          <Card className="glass-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/20">
                  <Info className="h-4 w-4 text-primary" />
                </div>
                System Updates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <AlertItem
                type="success"
                title="Stroke Team Notified"
                description="Metro General Hospital stroke team has been alerted and confirmed availability."
                time="3 min ago"
                icon={CheckCircle2}
              />
              <AlertItem
                type="info"
                title="CT Scanner Reserved"
                description="CT imaging slot reserved at Metro General for incoming stroke patient."
                time="4 min ago"
                icon={Radio}
              />
              <AlertItem
                type="success"
                title="Ambulance Dispatched"
                description="EMC-042 dispatched to 1847 Oak Street. ETA to incident: 4 minutes."
                time="6 min ago"
                icon={Truck}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="mt-4">
          <Card className="glass-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Activity Log</CardTitle>
                <Badge variant="outline" className="text-xs">
                  Last 30 minutes
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                <LogEntry
                  action="Green Corridor Initiated"
                  details="Incident #EMC-2024-8847 • Priority routing to Metro General"
                  time="14:32:45"
                  user="System AI"
                />
                <LogEntry
                  action="AI Route Selected"
                  details="Route optimized for stroke patient care • ETA 8 min • Distance 4.2 km"
                  time="14:32:42"
                  user="System AI"
                />
                <LogEntry
                  action="Hospital Notified"
                  details="Metro General Hospital stroke team alerted via automated system"
                  time="14:32:38"
                  user="System"
                />
                <LogEntry
                  action="Ambulance Dispatched"
                  details="EMC-042 assigned to incident • Crew: Martinez, Kim"
                  time="14:32:15"
                  user="Dr. Chen"
                />
                <LogEntry
                  action="Triage Analysis Complete"
                  details="AI confidence 94.2% • Diagnosis: Acute Ischemic Stroke • Severity: High"
                  time="14:32:10"
                  user="System AI"
                />
                <LogEntry
                  action="Incident Created"
                  details="Emergency intake form submitted • Patient: Male, 67 yrs • Location: 1847 Oak St"
                  time="14:31:55"
                  user="Dr. Chen"
                />
                <LogEntry
                  action="System Health Check"
                  details="All subsystems operational • 24 ambulances online • 12 active incidents"
                  time="14:30:00"
                  user="System"
                />
                <LogEntry
                  action="Shift Change"
                  details="Lead Dispatcher: Dr. Chen assumed command • Metro City Central"
                  time="14:00:00"
                  user="Admin"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
