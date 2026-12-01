// src/lib/dentists.ts — Stage 10.1: the dentist finder's data layer.
//
// Data source: OpenStreetMap through its Overpass search API.
// Why not Google? Places needs a billing-enabled API key. OpenStreetMap
// needs neither a key nor a card — the same "free, no credit card" rule
// that chose Neon.

export interface City {
  name: string
  lat: number
  lon: number
}

export interface Dentist {
  id: string
  name: string
  lat: number
  lon: number
  distanceKm: number
  phone?: string
  openingHours?: string
  address?: string
}

// Fallback starting points for when geolocation is denied or unavailable.
export const CITIES: City[] = [
  { name: 'Nairobi', lat: -1.2864, lon: 36.8172 },
  { name: 'Mombasa', lat: -4.0435, lon: 39.6682 },
  { name: 'Kisumu', lat: -0.0917, lon: 34.768 },
  { name: 'Nakuru', lat: -0.3031, lon: 36.08 },
  { name: 'Eldoret', lat: 0.5143, lon: 35.2698 },
]

// Straight-line distance between two points on Earth (haversine formula).
export function distanceKm(
  aLat: number,
  aLon: number,
  bLat: number,
  bLon: number,
): number {
  const R = 6371 // Earth's mean radius in kilometres
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(bLat - aLat)
  const dLon = toRad(bLon - aLon)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.asin(Math.sqrt(h))
}

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter'

interface OverpassElement {
  type: 'node' | 'way'
  id: number
  lat?: number
  lon?: number
  center?: { lat: number; lon: number }
  tags?: Record<string, string>
}

// Asks OpenStreetMap for dental clinics within radiusKm of a point and
// returns them nearest-first. Throws on any failure — the caller shows an
// honest error, never a made-up list.
export async function findDentistsNear(
  lat: number,
  lon: number,
  radiusKm = 8,
): Promise<Dentist[]> {
  const radiusMeters = Math.round(radiusKm * 1000)
  const query = [
    '[out:json][timeout:25];',
    '(',
    `  node["amenity"="dentist"](around:${radiusMeters},${lat},${lon});`,
    `  way["amenity"="dentist"](around:${radiusMeters},${lat},${lon});`,
    ');',
    'out center tags;',
  ].join('\n')

  const response = await fetch(OVERPASS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'data=' + encodeURIComponent(query),
  })
  if (!response.ok) {
    throw new Error(`overpass_failed_${response.status}`)
  }

  const data = (await response.json()) as { elements?: OverpassElement[] }

  const dentists: Dentist[] = []
  for (const element of data.elements ?? []) {
    const position =
      element.type === 'node'
        ? { lat: element.lat, lon: element.lon }
        : element.center
    if (!position || position.lat == null || position.lon == null) continue

    const tags = element.tags ?? {}
    dentists.push({
      id: `${element.type}/${element.id}`,
      name: tags.name ?? tags.operator ?? 'Unnamed dental clinic',
      lat: position.lat,
      lon: position.lon,
      distanceKm: distanceKm(lat, lon, position.lat, position.lon),
      phone: tags.phone ?? tags['contact:phone'],
      openingHours: tags.opening_hours,
      address:
        [tags['addr:street'], tags['addr:city']].filter(Boolean).join(', ') ||
        undefined,
    })
  }

  return dentists.sort((a, b) => a.distanceKm - b.distanceKm)
}