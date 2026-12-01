// src/lib/dentists.ts — clinic search against OpenStreetMap (Overpass API).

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
export const SEARCH_RADIUS_KM = 8
const MAX_RESULTS = 30

interface OverpassElement {
  type: 'node' | 'way' | 'relation'
  id: number
  lat?: number
  lon?: number
  center?: { lat: number; lon: number }
  tags?: Record<string, string>
}

type RawClinic = Omit<Dentist, 'distanceKm'>

// In-memory only (gone when the tab closes). Keyed by the ROUNDED search
// point, so repeat searches in the same area do not hit the server again.
const cache = new Map<string, RawClinic[]>()

function buildAddress(tags: Record<string, string>): string | undefined {
  if (tags['addr:full']) return tags['addr:full']
  const street = [tags['addr:housenumber'], tags['addr:street']]
    .filter(Boolean)
    .join(' ')
  const parts = [street, tags['addr:suburb'], tags['addr:city']].filter(Boolean)
  return parts.length > 0 ? parts.join(', ') : undefined
}

function toClinic(element: OverpassElement): RawClinic | null {
  const lat = element.lat ?? element.center?.lat
  const lon = element.lon ?? element.center?.lon
  if (lat === undefined || lon === undefined) return null
  const tags = element.tags ?? {}
  // OSM sometimes holds several numbers in one tag, separated by ";".
  const phone = (tags.phone ?? tags['contact:phone'])?.split(';')[0]?.trim()
  return {
    id: `${element.type}/${element.id}`,
    name: tags.name ?? tags['name:en'] ?? 'Dental clinic (name not mapped)',
    lat,
    lon,
    phone: phone || undefined,
    openingHours: tags.opening_hours,
    address: buildAddress(tags),
  }
}

export async function findDentistsNear(
  lat: number,
  lon: number,
): Promise<Dentist[]> {
  // Privacy: send the server a point rounded to about 1 km, never the
  // exact location. Distances below are still worked out from the exact one.
  const qLat = lat.toFixed(2)
  const qLon = lon.toFixed(2)
  const key = `${qLat},${qLon}`

  let clinics = cache.get(key)
  if (!clinics) {
    const around = `around:${SEARCH_RADIUS_KM * 1000},${qLat},${qLon}`
    const query =
      '[out:json][timeout:25];(' +
      `nwr["amenity"="dentist"](${around});` +
      `nwr["healthcare"="dentist"](${around});` +
      `nwr["healthcare:speciality"="dentistry"](${around});` +
      ');out center tags;'

    const response = await fetch(OVERPASS_URL, {
      method: 'POST',
      body: new URLSearchParams({ data: query }),
      signal: AbortSignal.timeout(25_000),
    })
    if (!response.ok) throw new Error(`Overpass HTTP ${response.status}`)
    const data = (await response.json()) as { elements?: OverpassElement[] }
    if (!Array.isArray(data.elements)) {
      throw new Error('Unexpected Overpass response')
    }

    // A clinic is often mapped twice (the point and its building): keep one.
    const seen = new Set<string>()
    clinics = []
    for (const element of data.elements) {
      const clinic = toClinic(element)
      if (!clinic) continue
      const dedupeKey = `${clinic.name.toLowerCase()}|${clinic.lat.toFixed(3)}|${clinic.lon.toFixed(3)}`
      if (seen.has(dedupeKey)) continue
      seen.add(dedupeKey)
      clinics.push(clinic)
    }
    // Do not cache an empty answer: it may just be a hiccup.
    if (clinics.length > 0) cache.set(key, clinics)
  }

  return clinics
    .map((clinic) => ({
      ...clinic,
      distanceKm: distanceKm(lat, lon, clinic.lat, clinic.lon),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, MAX_RESULTS)
}