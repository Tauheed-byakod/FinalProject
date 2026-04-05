"use client"

import {
  Activity,
  AlertCircle,
  Bed,
  Brain,
  Building2,
  CheckCircle2,
  Clock,
  Heart,
  Sparkles,
  Stethoscope,
  Users,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface DepartmentStatusProps {
  name: string
  icon: React.ElementType
  status: "Ready" | "Preparing" | "Limited" | "Full"
  load: number
}

function DepartmentStatus({
  name,
  icon: Icon,
  status,
  load,
}: DepartmentStatusProps) {
  const getStatusStyles = () => {
    switch (status) {
      case "Ready":
        return {
          badge: "border-success/30 bg-success/10 text-success",
          progress: "bg-success",
          text: "text-success",
        }
      case "Preparing":
        return {
          badge: "border-warning/30 bg-warning/10 text-warning",
          progress: "bg-warning",
          text: "text-warning",
        }
      case "Limited":
        return {
          badge: "border-warning/30 bg-warning/10 text-warning",
          progress: "bg-warning",
          text: "text-warning",
        }
      case "Full":
        return {
          badge: "border-critical/30 bg-critical/10 text-critical",
          progress: "bg-critical",
          text: "text-critical",
        }
    }
  }

  const styles = getStatusStyles()

  return (
    <div className="rounded-lg bg-secondary/50 p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            <Icon className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <div className="font-medium text-foreground">{name}</div>
            <Badge variant="outline" className={cn("mt-1 text-xs", styles.badge)}>
              {status}
            </Badge>
          </div>
        </div>
        <div className="text-right">
          <div className={cn("text-lg font-bold", styles.text)}>{load}%</div>
          <div className="text-xs text-muted-foreground">Capacity</div>
        </div>
      </div>
      <div className="mt-3">
        <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
          <div
            className={cn("h-full transition-all", styles.progress)}
            style={{ width: `${load}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export function HospitalReadiness() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Hospital Readiness Dashboard
          </h2>
          <p className="text-sm text-muted-foreground">
            Real-time facility status for Metro General Hospital
          </p>
        </div>
      </div>

      {/* Hospital Info Card */}
      <Card className="glass-card border-primary/30">
        <CardContent className="py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Building2 className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Metro General Hospital
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className="border-primary/30 bg-primary/10 text-primary"
                  >
                    Primary Stroke Center
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-success/30 bg-success/10 text-success"
                  >
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                    Ready to Receive
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="text-xs">Ambulance ETA</span>
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-primary">
                  8 min
                </div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center">
                <div className="text-xs text-muted-foreground">Distance</div>
                <div className="mt-1 font-mono text-2xl font-bold text-foreground">
                  4.2 km
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Department Readiness */}
        <Card className="glass-card border-border">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <Stethoscope className="h-5 w-5 text-primary" />
              Department Readiness
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <DepartmentStatus
              name="ICU"
              icon={Heart}
              status="Ready"
              load={65}
            />
            <DepartmentStatus
              name="Trauma"
              icon={Activity}
              status="Ready"
              load={45}
            />
            <DepartmentStatus
              name="Stroke Unit"
              icon={Brain}
              status="Preparing"
              load={72}
            />
            <DepartmentStatus
              name="CT / Imaging"
              icon={Zap}
              status="Ready"
              load={40}
            />
          </CardContent>
        </Card>

        {/* Bed Availability & Operational Load */}
        <div className="space-y-6">
          {/* Bed Availability */}
          <Card className="glass-card border-border">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-base">
                <Bed className="h-5 w-5 text-primary" />
                Bed Availability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-lg bg-secondary/50 p-4 text-center">
                  <div className="text-2xl font-bold text-success">12</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    ICU Beds
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full w-[60%] bg-success" />
                  </div>
                </div>
                <div className="rounded-lg bg-secondary/50 p-4 text-center">
                  <div className="text-2xl font-bold text-warning">5</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Stroke Beds
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full w-[75%] bg-warning" />
                  </div>
                </div>
                <div className="rounded-lg bg-secondary/50 p-4 text-center">
                  <div className="text-2xl font-bold text-foreground">28</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    General
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full w-[45%] bg-primary" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Receiving Team Status */}
          <Card className="glass-card border-border">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-base">
                <Users className="h-5 w-5 text-primary" />
                Receiving Team Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                    <span className="text-sm text-foreground">
                      Neurologist On-Call
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-success/30 bg-success/10 text-success"
                  >
                    Available
                  </Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-warning animate-pulse" />
                    <span className="text-sm text-foreground">
                      Stroke Team
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-warning/30 bg-warning/10 text-warning"
                  >
                    Alerting
                  </Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                    <span className="text-sm text-foreground">
                      CT Technician
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-success/30 bg-success/10 text-success"
                  >
                    Standby
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Clinical Summary */}
      <Card className="glass-card border-primary/30 bg-primary/5">
        <CardContent className="py-5">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary animate-pulse-glow">
              <Sparkles className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground">
                  AI Clinical Summary
                </h3>
                <Badge
                  variant="outline"
                  className="border-primary/30 bg-primary/10 text-primary"
                >
                  Real-time
                </Badge>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                <span className="font-medium text-critical">
                  Possible stroke case detected.
                </span>{" "}
                Ambulance ETA{" "}
                <span className="font-mono font-semibold text-primary">
                  8 minutes
                </span>
                . Recommend{" "}
                <span className="font-medium text-corridor">
                  immediate stroke team activation
                </span>
                , CT readiness, and{" "}
                <span className="font-medium text-success">
                  priority intake on arrival
                </span>
                . Patient is within the tPA treatment window. Green Corridor
                protocol has been initiated for signal priority clearance.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge className="bg-critical text-critical-foreground">
                  <AlertCircle className="mr-1 h-3 w-3" />
                  Time Critical
                </Badge>
                <Badge className="bg-corridor text-corridor-foreground">
                  <Zap className="mr-1 h-3 w-3" />
                  Green Corridor Active
                </Badge>
                <Badge className="bg-primary text-primary-foreground">
                  <CheckCircle2 className="mr-1 h-3 w-3" />
                  CT Reserved
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
