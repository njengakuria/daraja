// src/components/DentistMap.tsx — the map.
//
// Plain Leaflet inside React: React decides where the map mounts and what
// markers it holds; Leaflet owns everything inside the box. Tiles come
// from OpenStreetMap — no key, no billing.

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import type { Dentist } from '../lib/dentists'

// Bundlers hide Leaflet's default pin images, so we import them ourselves
// and Vite serves them from our own site (no third-party CDN needed).
const pin = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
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

  // New search: redraw the centre dot and every pin, then move the map.
  useEffect(() => {
    const map = mapRef.current
    const markers = markersRef.current
    if (!map || !markers) return
    markers.clearLayers()

    L.circleMarker([center.lat, center.lon], {
      radius: 8,
      color: '#1d4ed8',
      fillColor: '#3b82f6',
      fillOpacity: 0.9,
      weight: 2,
    })
      .addTo(markers)
      .bindPopup('Search centre')

    for (const dentist of dentists) {
      // Clinic names come from OpenStreetMap, which anyone can edit. Putting
      // them in a text node (never an HTML string) means they can never run
      // as code.
      const label = document.createElement('strong')
      label.textContent = dentist.name
      L.marker([dentist.lat, dentist.lon], { icon: pin, title: dentist.name })
        .addTo(markers)
        .bindPopup(label)
        .on('click', () => onSelect?.(dentist.id))
    }

    if (dentists.length > 0) {
      const points: L.LatLngTuple[] = [
        [center.lat, center.lon],
        ...dentists.map((d): L.LatLngTuple => [d.lat, d.lon]),
      ]
      map.fitBounds(L.latLngBounds(points), { padding: [30, 30], maxZoom: 15 })
    } else {
      map.setView([center.lat, center.lon], 12)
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
      role="region"
      aria-label="Map of dental clinics"
      className="isolate h-80 w-full rounded-xl border border-slate-200"
    />
  )

}