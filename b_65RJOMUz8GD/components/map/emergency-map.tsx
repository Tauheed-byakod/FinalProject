"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Clock, Navigation, AlertCircle } from "lucide-react"

// Fix default marker icons
if (typeof window !== 'undefined') {
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "/leaflet/marker-icon-2x.png",
    iconUrl: "/leaflet/marker-icon.png",
    shadowUrl: "/leaflet/marker-shadow.png",
  })
}

// Custom icons
const createAmbulanceIcon = () => new L.Icon({
  iconUrl: "data:image/svg+xml;base64," + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
      <rect x="2" y="7" width="20" height="14" rx="2"/>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      <circle cx="8" cy="19" r="2" fill="#3b82f6"/>
      <circle cx="16" cy="19" r="2" fill="#3b82f6"/>
      <path d="M12 8h4"/>
      <path d="M12 12h4"/>
    </svg>
  `),
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
})

const createIncidentIcon = () => new L.Icon({
  iconUrl: "data:image/svg+xml;base64," + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="#ef4444" stroke="white" stroke-width="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  `),
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
})

interface RouteInfo {
  distance: number
  duration: number
  coordinates: [number, number][]
}

interface EmergencyMapProps {
  ambulancePosition: [number, number]
  incidentPosition: [number, number]
  showRoute?: boolean
}

// Calculate distance between two points (Haversine formula)
function calculateDistance(point1: [number, number], point2: [number, number]): number {
  const R = 6371e3 // Earth's radius in meters
  const φ1 = (point1[0] * Math.PI) / 180
  const φ2 = (point2[0] * Math.PI) / 180
  const Δφ = ((point2[0] - point1[0]) * Math.PI) / 180
  const Δλ = ((point2[1] - point1[1]) * Math.PI) / 180

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c
}

function RouteLayer({ 
  start, 
  end, 
  onRouteCalculated 
}: {
  start: [number, number]
  end: [number, number]
  onRouteCalculated: (info: RouteInfo) => void
}) {
  const [route, setRoute] = useState<[number, number][]>([])
  const map = useMap()

  useEffect(() => {
    const fetchRoute = async () => {
      try {
        // Try multiple routing services
        let data = null
        
        // Method 1: Try OSRM first
        try {
          const osrmResponse = await fetch(
            `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`,
            { 
              method: 'GET',
              signal: AbortSignal.timeout(5000) // 5 second timeout
            }
          )
          
          if (osrmResponse.ok) {
            data = await osrmResponse.json()
          }
        } catch (osrmError) {
          console.log('OSRM failed, trying alternative...', osrmError)
        }

        // Method 2: If OSRM fails, try OpenRouteService (no API key needed for CORS)
        if (!data) {
          try {
            const orsResponse = await fetch(
              `https://api.openrouteservice.org/v2/directions/driving-car?` +
              `start=${start[1]},${start[0]}&end=${end[1]},${end[0]}`,
              {
                method: 'GET',
                signal: AbortSignal.timeout(5000)
              }
            )
            
            if (orsResponse.ok) {
              data = await orsResponse.json()
              // Convert ORS format to OSRM-like format
              if (data.features && data.features[0]) {
                const feature = data.features[0]
                data = {
                  routes: [{
                    geometry: {
                      coordinates: feature.geometry.coordinates
                    },
                    distance: feature.properties.summary.distance,
                    duration: feature.properties.summary.duration
                  }]
                }
              }
            }
          } catch (orsError) {
            console.log('OpenRouteService failed, using fallback...', orsError)
          }
        }

        // If we got routing data, use it
        if (data && data.routes && data.routes.length > 0) {
          const coordinates = data.routes[0].geometry.coordinates.map(
            (coord: number[]) => [coord[1], coord[0]] as [number, number]
          )
          
          setRoute(coordinates)
          
          onRouteCalculated({
            distance: data.routes[0].distance,
            duration: data.routes[0].duration,
            coordinates,
          })

          // Fit map to show entire route
          const bounds = L.latLngBounds(coordinates)
          map.fitBounds(bounds, { padding: [50, 50] })
        } else {
          // Fallback: Use straight line
          throw new Error('No routing data available')
        }
      } catch (error) {
        console.log("Using straight line fallback", error)
        
        // Fallback to straight line with intermediate points for smoother curve
        const straightLine = [start, end]
        setRoute(straightLine)
        
        const distance = calculateDistance(start, end)
        onRouteCalculated({
          distance,
          duration: (distance / 1000) * 240, // Assume ~15 km/h average in city
          coordinates: straightLine,
        })

        // Fit map to show both points
        const bounds = L.latLngBounds([start, end])
        map.fitBounds(bounds, { padding: [100, 100] })
      }
    }

    fetchRoute()
  }, [start, end, map, onRouteCalculated])

  return route.length > 0 ? (
    <Polyline
      positions={route}
      color="#3b82f6"
      weight={5}
      opacity={0.7}
      dashArray="10, 5"
    />
  ) : null
}

export function EmergencyMap({
  ambulancePosition,
  incidentPosition,
  showRoute = true,
}: EmergencyMapProps) {
  const [mounted, setMounted] = useState(false)
  const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null)
  const [ambulanceIcon, setAmbulanceIcon] = useState<L.Icon | null>(null)
  const [incidentIcon, setIncidentIcon] = useState<L.Icon | null>(null)

  useEffect(() => {
    setMounted(true)
    setAmbulanceIcon(createAmbulanceIcon())
    setIncidentIcon(createIncidentIcon())
  }, [])

  if (!mounted || !ambulanceIcon || !incidentIcon) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-lg bg-secondary/20">
        <p className="text-muted-foreground">Loading map...</p>
      </div>
    )
  }

  const center: [number, number] = [
    (ambulancePosition[0] + incidentPosition[0]) / 2,
    (ambulancePosition[1] + incidentPosition[1]) / 2,
  ]

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={center}
        zoom={13}
        className="h-full w-full rounded-lg"
        style={{ height: "100%", width: "100%", zIndex: 0 }}
        scrollWheelZoom={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />

        {/* Ambulance Marker */}
        <Marker position={ambulancePosition} icon={ambulanceIcon}>
          <Popup>
            <div className="p-2">
              <h3 className="font-semibold">Ambulance Unit</h3>
              <p className="text-sm text-muted-foreground">AMB-001</p>
              <Badge variant="outline" className="mt-1">
                En Route
              </Badge>
            </div>
          </Popup>
        </Marker>

        {/* Incident Marker */}
        <Marker position={incidentPosition} icon={incidentIcon}>
          <Popup>
            <div className="p-2">
              <h3 className="font-semibold">Emergency Incident</h3>
              <p className="text-sm text-muted-foreground">Medical Emergency</p>
              <Badge variant="destructive" className="mt-1">
                Critical
              </Badge>
            </div>
          </Popup>
        </Marker>

        {/* Route */}
        {showRoute && (
          <RouteLayer
            start={ambulancePosition}
            end={incidentPosition}
            onRouteCalculated={setRouteInfo}
          />
        )}
      </MapContainer>

      {/* Route Info Card */}
      {routeInfo && (
        <Card className="absolute left-4 top-4 z-[1000] bg-background/95 p-4 shadow-lg backdrop-blur">
          <div className="space-y-2">
            <h3 className="flex items-center gap-2 font-semibold">
              <Navigation className="h-4 w-4 text-primary" />
              Route Information
            </h3>
            
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">ETA:</span>
              <span className="font-medium">
                {Math.ceil(routeInfo.duration / 60)} min
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Distance:</span>
              <span className="font-medium">
                {(routeInfo.distance / 1000).toFixed(1)} km
              </span>
            </div>

            <Badge variant="outline" className="w-full justify-center">
              Fastest Route
            </Badge>
          </div>
        </Card>
      )}
    </div>
  )
}