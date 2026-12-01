// src/components/DentistMap.tsx — Stage 10.1: the map.
//
// Plain Leaflet inside React: React decides where the map mounts and what
// markers it holds; Leaflet owns everything inside the box. Tiles come
// from OpenStreetMap — no key, no billing.

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Dentist } from '../lib/dentists'

// Bundlers hide Leaflet's default pin images, so we point straight at the
// published copies — the classic Leaflet + Vite fix.
const pin = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

interface DentistMapProps {
  center: { lat: number; lon: number }
  dentists: Dentist[]
  selectedId: string | null
  onSelect?: (id: string) => void
}

export default function DentistMap({
  center,
  dentists,
  selectedId,
  onSelect,
}: DentistMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.LayerGroup | null>(null)

  // The map is created exactly once, when the container first appears.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    const map = L.map(containerRef.current).setView([center.lat, center.lon], 12)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)
    markersRef.current = L.layerGroup().addTo(map)
    mapRef.current = map
    return () => {
      map.remove()
      mapRef.current = null
      markersRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // New search results: redraw the "you are here" dot and every clinic pin.
  useEffect(() => {
    const markers = markersRef.current
    if (!markers) return
    markers.clearLayers()

    L.circleMarker([center.lat, center.lon], {
      radius: 8,
      color: '#1d4ed8',
      fillColor: '#3b82f6',
      fillOpacity: 0.9,
      weight: 2,
    })
      .addTo(markers)
      .bindPopup('You are here')

    for (const dentist of dentists) {
      L.marker([dentist.lat, dentist.lon], { icon: pin })
        .addTo(markers)
        .bindPopup(`<strong>${dentist.name}</strong>`)
        .on('click', () => onSelect?.(dentist.id))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dentists, center])

  // Selecting a clinic in the list flies the map to its pin.
  useEffect(() => {
    if (!selectedId || !mapRef.current) return
    const dentist = dentists.find((d) => d.id === selectedId)
    if (dentist) mapRef.current.flyTo([dentist.lat, dentist.lon], 15)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId])

  return (
    <div
      ref={containerRef}
      className="h-80 w-full rounded-xl border border-slate-200"
    />
  )
}