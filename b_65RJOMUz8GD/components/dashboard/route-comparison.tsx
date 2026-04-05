"use client"

import {
  AlertTriangle,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Gauge,
  Map,
  Route,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface RouteCardProps {
  title: string
  eta: number
  distance: number
  hospitalType: string
  roadSmoothness: number
  trafficLevel: "Low" | "Medium" | "High"
  suitabilityScore: number
  badge: string
  isSelected?: boolean
  isAiRecommended?: boolean
  variant: "fastest" | "clinical" | "ai"
}

function RouteCard({
  title,
  eta,
  distance,
  hospitalType,
  roadSmoothness,
  trafficLevel,
  suitabilityScore,
  badge,
  isSelected = false,
  isAiRecommended = false,
  variant,
}: RouteCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "fastest":
        return {
          border: isSelected ? "border-warning" : "border-border",
          glow: isSelected ? "shadow-warning/20" : "",
          accent: "text-warning",
          bg: "bg-warning/10",
          badgeClass: "border-warning/30 bg-warning/10 text-warning",
          progressBg: "bg-warning",
        }
      case "clinical":
        return {
          border: isSelected ? "border-success" : "border-border",
          glow: isSelected ? "shadow-success/20" : "",
          accent: "text-success",
          bg: "bg-success/10",
          badgeClass: "border-success/30 bg-success/10 text-success",
          progressBg: "bg-success",
        }
      case "ai":
        return {
          border: "border-primary border-2",
          glow: "shadow-xl shadow-primary/20",
          accent: "text-primary",
          bg: "bg-primary/10",
          badgeClass: "border-primary/30 bg-primary/10 text-primary",
          progressBg: "bg-primary",
        }
    }
  }

  const styles = getVariantStyles()

  const getTrafficColor = (level: string) => {
    switch (level) {
      case "Low":
        return "text-success"
      case "Medium":
        return "text-warning"
      case "High":
        return "text-critical"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <Card
      className={cn(
        "glass-card relative overflow-hidden transition-all duration-300 hover:scale-[1.02]",
        styles.border,
        styles.glow
      )}
    >
      {isAiRecommended && (
        <div className="absolute right-0 top-0">
          <div className="relative overflow-hidden">
            <div className="absolute right-0 top-0 h-20 w-20 translate-x-8 -translate-y-8 rotate-45 bg-primary" />
            <Sparkles className="absolute right-2 top-2 h-4 w-4 text-primary-foreground" />
          </div>
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg",
                styles.bg
              )}
            >
              <Route className={cn("h-5 w-5", styles.accent)} />
            </div>
            <div>
              <CardTitle className="text-base">{title}</CardTitle>
              <Badge variant="outline" className={cn("mt-1", styles.badgeClass)}>
                {badge}
              </Badge>
            </div>
          </div>
          {isSelected && (
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="h-4 w-4" />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* ETA & Distance */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-secondary/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              ETA
            </div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className={cn("text-2xl font-bold", styles.accent)}>
                {eta}
              </span>
              <span className="text-sm text-muted-foreground">min</span>
            </div>
          </div>
          <div className="rounded-lg bg-secondary/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Map className="h-3 w-3" />
              Distance
            </div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-foreground">
                {distance}
              </span>
              <span className="text-sm text-muted-foreground">km</span>
            </div>
          </div>
        </div>

        {/* Hospital Type */}
        <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
          <span className="text-sm text-muted-foreground">Hospital Type</span>
          <span className="text-sm font-medium text-foreground">
            {hospitalType}
          </span>
        </div>

        {/* Metrics */}
        <div className="space-y-3">
          {/* Road Smoothness */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Gauge className="h-3 w-3" />
                Road Smoothness
              </div>
              <span className="font-medium text-foreground">
                {roadSmoothness}%
              </span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className={cn("h-full transition-all", styles.progressBg)}
                style={{ width: `${roadSmoothness}%` }}
              />
            </div>
          </div>

          {/* Traffic Congestion */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Car className="h-3 w-3" />
              Traffic Level
            </div>
            <Badge
              variant="outline"
              className={cn("text-xs", getTrafficColor(trafficLevel))}
            >
              {trafficLevel}
            </Badge>
          </div>

          {/* Suitability Score */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <TrendingUp className="h-3 w-3" />
                Suitability Score
              </div>
              <span className={cn("font-bold", styles.accent)}>
                {suitabilityScore}%
              </span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className={cn("h-full transition-all", styles.progressBg)}
                style={{ width: `${suitabilityScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Map className="mr-1.5 h-3.5 w-3.5" />
            View on Map
          </Button>
          <Button
            size="sm"
            className={cn(
              "flex-1",
              isAiRecommended
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : ""
            )}
            variant={isAiRecommended ? "default" : "outline"}
          >
            <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
            Select Route
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function RouteComparison() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Route Intelligence
          </h2>
          <p className="text-sm text-muted-foreground">
            Compare optimal routes based on AI analysis
          </p>
        </div>
        <Badge
          variant="outline"
          className="border-primary/30 bg-primary/10 text-primary"
        >
          <Zap className="mr-1 h-3 w-3" />3 Routes Analyzed
        </Badge>
      </div>

      {/* Route Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <RouteCard
          title="Fastest Route"
          eta={6}
          distance={3.8}
          hospitalType="General Hospital"
          roadSmoothness={65}
          trafficLevel="Medium"
          suitabilityScore={72}
          badge="Standard"
          variant="fastest"
        />

        <RouteCard
          title="Clinical / Safe Route"
          eta={10}
          distance={5.2}
          hospitalType="Primary Stroke Center"
          roadSmoothness={92}
          trafficLevel="Low"
          suitabilityScore={85}
          badge="Safer"
          variant="clinical"
        />

        <RouteCard
          title="AI Selected Route"
          eta={8}
          distance={4.2}
          hospitalType="Primary Stroke Center"
          roadSmoothness={88}
          trafficLevel="Low"
          suitabilityScore={96}
          badge="AI Recommended"
          isSelected
          isAiRecommended
          variant="ai"
        />
      </div>

      {/* AI Explanation Card */}
      <Card className="glass-card border-primary/20 bg-primary/5">
        <CardContent className="flex items-start gap-4 py-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              AI Route Selection Rationale
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              The AI selected route optimizes for{" "}
              <span className="text-primary">stroke patient care</span> by
              balancing ETA with road conditions. This route provides access to
              a{" "}
              <span className="text-primary">Primary Stroke Center</span> within
              the critical treatment window while maintaining smooth road
              conditions to minimize patient discomfort. Green Corridor protocol
              has been activated for priority signal clearance.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge
                variant="outline"
                className="border-success/30 bg-success/10 text-success"
              >
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Within tPA Window
              </Badge>
              <Badge
                variant="outline"
                className="border-corridor/30 bg-corridor/10 text-corridor"
              >
                <Zap className="mr-1 h-3 w-3" />
                Green Corridor Active
              </Badge>
              <Badge
                variant="outline"
                className="border-primary/30 bg-primary/10 text-primary"
              >
                <AlertTriangle className="mr-1 h-3 w-3" />
                CT Ready on Arrival
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
