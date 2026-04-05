"use client"

import { useState } from "react"
import {
  Activity,
  AlertCircle,
  Brain,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Sparkles,
  Target,
  Zap,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export function EmergencyIntake() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(true)

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setIsAnalyzing(false)
      setShowResults(true)
    }, 2000)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Incident Intake Form */}
      <Card className="glass-card border-border">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Activity className="h-4 w-4" />
            </div>
            Incident Intake Form
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label
              htmlFor="symptoms"
              className="text-sm font-medium text-foreground"
            >
              Patient Symptoms / Incident Description
            </Label>
            <Textarea
              id="symptoms"
              placeholder="Describe symptoms, patient condition, and incident details..."
              className="min-h-[120px] resize-none bg-input/50 text-foreground placeholder:text-muted-foreground"
              defaultValue="67-year-old male, sudden onset severe headache, right-sided weakness, slurred speech. Symptoms started approximately 45 minutes ago. Patient is conscious but confused. No known allergies."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="age" className="text-sm font-medium">
                Age
              </Label>
              <Input
                id="age"
                type="number"
                placeholder="Patient age"
                className="bg-input/50"
                defaultValue="67"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="emergency-type" className="text-sm font-medium">
                Emergency Type
              </Label>
              <Select defaultValue="stroke">
                <SelectTrigger className="bg-input/50">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stroke">Stroke</SelectItem>
                  <SelectItem value="cardiac">Cardiac</SelectItem>
                  <SelectItem value="trauma">Trauma</SelectItem>
                  <SelectItem value="respiratory">Respiratory</SelectItem>
                  <SelectItem value="unknown">Unknown</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Incident Location</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Enter address or coordinates"
                className="bg-input/50 pl-10"
                defaultValue="1847 Oak Street, Metro City Central"
              />
            </div>
            {/* Mini Map Preview */}
            <div className="relative mt-2 h-24 overflow-hidden rounded-lg bg-secondary/50">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="h-3 w-3 rounded-full bg-critical" />
                  <div className="absolute inset-0 h-3 w-3 rounded-full bg-critical animate-pulse-ring" />
                </div>
              </div>
              <div className="absolute inset-0 opacity-20">
                <svg viewBox="0 0 200 100" className="h-full w-full">
                  <line
                    x1="0"
                    y1="50"
                    x2="200"
                    y2="50"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                  <line
                    x1="50"
                    y1="0"
                    x2="50"
                    y2="100"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                  <line
                    x1="100"
                    y1="0"
                    x2="100"
                    y2="100"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                  <line
                    x1="150"
                    y1="0"
                    x2="150"
                    y2="100"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                  <line
                    x1="0"
                    y1="25"
                    x2="200"
                    y2="25"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                  <line
                    x1="0"
                    y1="75"
                    x2="200"
                    y2="75"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                </svg>
              </div>
            </div>
          </div>

          <Button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90"
            size="lg"
          >
            {isAnalyzing ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Analyzing with AI...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Analyze & Dispatch
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* AI Triage Output */}
      <Card className="glass-card border-border">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Brain className="h-4 w-4" />
              </div>
              AI Triage Analysis
            </CardTitle>
            {showResults && (
              <Badge
                variant="outline"
                className="border-primary/30 bg-primary/10 text-primary"
              >
                <Sparkles className="mr-1 h-3 w-3" />
                AI Generated
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {showResults ? (
            <div className="space-y-4">
              {/* Result Cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-secondary/50 p-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Target className="h-3 w-3" />
                    Probable Condition
                  </div>
                  <div className="mt-1 text-lg font-semibold text-foreground">
                    Acute Ischemic Stroke
                  </div>
                </div>

                <div className="rounded-lg bg-secondary/50 p-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <AlertCircle className="h-3 w-3" />
                    Severity Level
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge className="bg-critical text-critical-foreground">
                      HIGH
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      Critical
                    </span>
                  </div>
                </div>
              </div>

              {/* Confidence Score */}
              <div className="rounded-lg bg-secondary/50 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Zap className="h-3 w-3" />
                    AI Confidence Score
                  </div>
                  <span className="font-mono text-lg font-bold text-primary">
                    94.2%
                  </span>
                </div>
                <Progress value={94.2} className="mt-2 h-2 bg-secondary" />
              </div>

              {/* Recommended Hospital */}
              <div className="rounded-lg bg-secondary/50 p-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Heart className="h-3 w-3" />
                  Recommended Hospital Type
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-lg font-semibold text-foreground">
                    Primary Stroke Center
                  </span>
                  <Badge
                    variant="outline"
                    className="border-success/30 bg-success/10 text-success"
                  >
                    Available
                  </Badge>
                </div>
              </div>

              {/* AI Insights */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-primary">
                  <Sparkles className="h-4 w-4" />
                  AI Clinical Insights
                </div>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <Clock className="mt-0.5 h-3 w-3 text-warning" />
                    <span>
                      <span className="font-medium text-warning">
                        Time-sensitive condition detected
                      </span>{" "}
                      - Within tPA window
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 text-success" />
                    <span>
                      Stroke-ready facility recommended with CT capability
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 text-corridor" />
                    <span>
                      <span className="font-medium text-corridor">
                        Green Corridor eligible
                      </span>{" "}
                      - Priority routing active
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="flex h-64 flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/50">
                <Brain className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                Submit incident details to receive AI-powered triage analysis
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
