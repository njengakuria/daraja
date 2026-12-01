import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import type { Dentist } from '@/lib/dentists'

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
  centerLabel: string
  dentists: Dentist[]
  selectedId: string | null
  mapLabel: string
  unnamedClinicLabel: string
  contributorsLabel: string
  onSelect: (id: string) => void
}

export default function DentistMap({
  center,
  centerLabel,
  dentists,
  selectedId,
  mapLabel,
  unnamedClinicLabel,
  contributorsLabel,
  onSelect,
}: DentistMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.LayerGroup | null>(null)
  const attributionRef = useRef<string | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    const map = L.map(containerRef.current, { zoomControl: true }).setView(
      [center.lat, center.lon],
      12,
    )
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
    }).addTo(map)
    markersRef.current = L.layerGroup().addTo(map)
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
      markersRef.current = null
    }
    // The map instance belongs to this container for its whole lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const markers = markersRef.current
    if (!map || !markers) return
    if (attributionRef.current) {
      map.attributionControl.removeAttribution(attributionRef.current)
    }
    const translatedAttribution = contributorsLabel
    map.attributionControl.addAttribution(translatedAttribution)
    attributionRef.current = translatedAttribution
    markers.clearLayers()

    const centerPopup = document.createElement('span')
    centerPopup.textContent = centerLabel
    L.circleMarker([center.lat, center.lon], {
      radius: 8,
      color: '#0A4969',
      fillColor: '#0A4969',
      fillOpacity: 0.95,
      weight: 2,
    })
      .addTo(markers)
      .bindPopup(centerPopup)

    for (const dentist of dentists) {
      const clinicName = dentist.name?.trim() || unnamedClinicLabel
      const popup = document.createElement('strong')
      popup.textContent = clinicName
      L.marker([dentist.lat, dentist.lon], { icon: pin, title: clinicName })
        .addTo(markers)
        .bindPopup(popup)
        .on('click', () => onSelect(dentist.id))
    }

    if (dentists.length > 0) {
      const points: L.LatLngTuple[] = [
        [center.lat, center.lon],
        ...dentists.map((dentist): L.LatLngTuple => [dentist.lat, dentist.lon]),
      ]
      map.fitBounds(L.latLngBounds(points), { padding: [28, 28], maxZoom: 15 })
    } else {
      map.setView([center.lat, center.lon], 12)
    }
  }, [center, centerLabel, contributorsLabel, dentists, onSelect, unnamedClinicLabel])

  useEffect(() => {
    if (!selectedId || !mapRef.current) return
    const dentist = dentists.find((clinic) => clinic.id === selectedId)
    if (dentist) mapRef.current.flyTo([dentist.lat, dentist.lon], 15)
  }, [dentists, selectedId])

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={mapLabel}
      className="relative z-0 isolate h-80 w-full rounded-2xl ring-1 ring-line"
    />
  )
}
