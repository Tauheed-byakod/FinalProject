"use client"

import { EmergencyMap } from "@/components/map/emergency-map"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Truck, AlertTriangle } from "lucide-react"

export function DispatchMap() {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Live Dispatch Map</h2>
          <p className="text-muted-foreground">
            Real-time ambulance tracking and route optimization
          </p>
        </div>
        <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
          <span className="mr-1.5 h-2 w-2 rounded-full bg-success animate-pulse" />
          Live Tracking
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Truck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Units</p>
              <p className="text-2xl font-bold">3</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
              <Activity className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">En Route</p>
              <p className="text-2xl font-bold">2</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-critical/10">
              <AlertTriangle className="h-5 w-5 text-critical" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Critical Cases</p>
              <p className="text-2xl font-bold">1</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Map Container */}
      <Card className="overflow-hidden">
        <div className="h-[600px] w-full">
          <EmergencyMap
            ambulancePosition={[13.134229379894586, 77.5693497794374]} // NYC - Ambulance location
            incidentPosition={[13.174657471032019, 77.56554624667679]}   // Times Square - Incident
            showRoute={true}
          />
        </div>
      </Card>

      {/* Active Incidents List */}
      <Card className="p-4">
        <h3 className="mb-4 font-semibold">Active Incidents</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-critical animate-pulse" />
              <div>
                <p className="font-medium">#EMC-2024-8847</p>
                <p className="text-sm text-muted-foreground">Cardiac Arrest - Times Square</p>
              </div>
            </div>
            <Badge variant="destructive">Critical</Badge>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-warning animate-pulse" />
              <div>
                <p className="font-medium">#EMC-2024-8846</p>
                <p className="text-sm text-muted-foreground">Traffic Accident - Broadway</p>
              </div>
            </div>
            <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning">
              High
            </Badge>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
              <div>
                <p className="font-medium">#EMC-2024-8845</p>
                <p className="text-sm text-muted-foreground">Minor Injury - Central Park</p>
              </div>
            </div>
            <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
              Low
            </Badge>
          </div>
        </div>
      </Card>
    </div>
  )
}