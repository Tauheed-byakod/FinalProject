"use client"

import {
  Activity,
  Building2,
  Car,
  Clock,
  MapPin,
  Navigation,
  Route,
  Truck,
  User,
  Zap,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function DispatchMap() {
  return (
    <div className="relative h-[calc(100vh-12rem)] min-h-[600px]">
      {/* Main Map Area */}
      <div className="absolute inset-0 overflow-hidden rounded-xl bg-[#0a1628]">
        {/* Grid Lines */}
        <svg className="absolute inset-0 h-full w-full opacity-20">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-primary/30"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Road Network SVG */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 800">
          {/* Major Roads */}
          <path
            d="M 0 400 Q 300 400 600 350 T 1200 400"
            fill="none"
            stroke="#1e3a5f"
            strokeWidth="12"
          />
          <path
            d="M 200 0 Q 200 200 250 400 T 200 800"
            fill="none"
            stroke="#1e3a5f"
            strokeWidth="10"
          />
          <path
            d="M 600 0 Q 580 200 600 400 T 620 800"
            fill="none"
            stroke="#1e3a5f"
            strokeWidth="14"
          />
          <path
            d="M 1000 0 Q 980 200 1000 400 T 980 800"
            fill="none"
            stroke="#1e3a5f"
            strokeWidth="10"
          />
          <path
            d="M 0 200 Q 400 180 800 220 T 1200 200"
            fill="none"
            stroke="#1e3a5f"
            strokeWidth="8"
          />
          <path
            d="M 0 600 Q 400 620 800 580 T 1200 600"
            fill="none"
            stroke="#1e3a5f"
            strokeWidth="8"
          />

          {/* Route Options */}
          {/* Fastest Route - Amber */}
          <path
            d="M 350 380 Q 450 360 550 340 T 750 380"
            fill="none"
            className="route-fastest"
          />

          {/* Clinical Route - Green */}
          <path
            d="M 350 380 Q 400 420 500 400 Q 600 380 700 400 T 750 380"
            fill="none"
            className="route-clinical"
          />

          {/* AI Selected Route - Cyan */}
          <path
            d="M 350 380 Q 420 350 520 360 Q 620 370 680 350 T 750 380"
            fill="none"
            className="route-ai"
          />

          {/* Green Corridor - Teal Glow */}
          <path
            d="M 350 380 Q 380 320 450 310 Q 550 300 650 320 T 750 380"
            fill="none"
            className="route-corridor"
          />
        </svg>

        {/* Incident Marker with Pulse */}
        <div className="absolute left-[28%] top-[45%]">
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-critical bg-critical/20">
              <MapPin className="h-5 w-5 text-critical" />
            </div>
            <div className="absolute inset-0 rounded-full border-2 border-critical animate-pulse-ring" />
            <div
              className="absolute inset-0 rounded-full border-2 border-critical animate-pulse-ring"
              style={{ animationDelay: "0.5s" }}
            />
          </div>
          <div className="absolute left-12 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-card/90 px-2 py-1 text-xs font-medium backdrop-blur-sm">
            Incident Location
          </div>
        </div>

        {/* Ambulance Markers */}
        <div className="absolute left-[22%] top-[38%]">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg shadow-success/30">
            <Truck className="h-4 w-4" />
          </div>
          <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-success animate-pulse" />
        </div>

        <div className="absolute left-[45%] top-[55%]">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Truck className="h-4 w-4" />
          </div>
        </div>

        <div className="absolute left-[65%] top-[30%]">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Truck className="h-4 w-4" />
          </div>
        </div>

        {/* Hospital Markers */}
        <div className="absolute left-[60%] top-[45%]">
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-primary bg-primary/20">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <Badge className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-primary text-primary-foreground">
              Selected
            </Badge>
          </div>
        </div>

        <div className="absolute left-[80%] top-[35%]">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
            <Building2 className="h-4 w-4" />
          </div>
        </div>

        <div className="absolute left-[75%] top-[60%]">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
            <Building2 className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Floating Overlay Cards */}
      <div className="absolute left-4 top-4 flex flex-col gap-3">
        {/* Incident Summary */}
        <Card className="w-64 glass-card border-border shadow-xl">
          <CardHeader className="pb-2 pt-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <div className="h-2 w-2 rounded-full bg-critical animate-pulse" />
              Incident Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-3 pt-0 text-xs">
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type</span>
                <span className="font-medium text-critical">
                  Stroke - HIGH
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Patient</span>
                <span className="font-medium">Male, 67 yrs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Location</span>
                <span className="font-medium">1847 Oak St</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dispatch Status */}
        <Card className="w-64 glass-card border-border shadow-xl">
          <CardHeader className="pb-2 pt-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Navigation className="h-4 w-4 text-success" />
              Dispatch Status
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-3 pt-0 text-xs">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-success/30 bg-success/10 text-success"
                >
                  En Route
                </Badge>
                <span className="text-muted-foreground">2 min ago</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ambulance</span>
                <span className="font-mono font-medium">EMC-042</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Crew</span>
                <span className="font-medium">Martinez, Kim</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Side Cards */}
      <div className="absolute right-4 top-4 flex flex-col gap-3">
        {/* Destination */}
        <Card className="w-64 glass-card border-border shadow-xl">
          <CardHeader className="pb-2 pt-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Building2 className="h-4 w-4 text-primary" />
              Destination Hospital
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-3 pt-0 text-xs">
            <div className="space-y-1.5">
              <div className="font-medium">Metro General Hospital</div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-primary/30 bg-primary/10 text-primary"
                >
                  Stroke Center
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium text-success">Ready</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ETA */}
        <Card className="w-64 glass-card border-primary/30 border-2 shadow-xl shadow-primary/10">
          <CardHeader className="pb-2 pt-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-primary" />
              Estimated Arrival
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-3 pt-0">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold text-primary">
                8
              </span>
              <span className="text-lg text-muted-foreground">min</span>
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              AI-optimized route • 4.2 km
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Route Legend */}
      <div className="absolute bottom-4 left-4">
        <Card className="glass-card border-border shadow-xl">
          <CardContent className="flex items-center gap-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-6 bg-warning" style={{ strokeDasharray: "4 2" }} />
              <span className="text-xs text-muted-foreground">Fastest</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-6 bg-success" />
              <span className="text-xs text-muted-foreground">Clinical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1 w-6 rounded-full bg-primary shadow-sm shadow-primary/50" />
              <span className="text-xs font-medium text-primary">
                AI Selected
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1 w-6 rounded-full bg-corridor shadow-sm shadow-corridor/50" />
              <span className="text-xs text-corridor">Green Corridor</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Selection Badge */}
      <div className="absolute bottom-4 right-4">
        <Card className="glass-card border-primary/30 shadow-xl">
          <CardContent className="flex items-center gap-3 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Route Selected</div>
              <div className="font-semibold text-primary">
                AI Green Corridor
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
