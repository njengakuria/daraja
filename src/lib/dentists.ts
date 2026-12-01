// Clinic search against OpenStreetMap's public Overpass API.

export interface County {
  name: string
  headquarters: string
  lat: number
  lon: number
}

// County administrative-centre coordinates from the PCGN Kenya Toponymic
// Factfile (updated January 2026). Those paired coordinates are within the
// county named in each row. Laikipia's gazetted HQ is Rumuruti; its town-centre
// coordinate is approximate because the factfile lists Nanyuki instead.
// https://assets.publishing.service.gov.uk/media/6981e0e9015e2ba11991bb6a/Kenya_Toponymic_Factfile.pdf
export const COUNTIES: County[] = [
  { name: 'Baringo', headquarters: 'Kabarnet', lat: 0.491944, lon: 35.743056 },
  { name: 'Bomet', headquarters: 'Bomet', lat: -0.783333, lon: 35.35 },
  { name: 'Bungoma', headquarters: 'Bungoma', lat: 0.563611, lon: 34.560556 },
  { name: 'Busia', headquarters: 'Busia', lat: 0.458611, lon: 34.116111 },
  { name: 'Elgeyo-Marakwet', headquarters: 'Iten', lat: 0.670278, lon: 35.508056 },
  { name: 'Embu', headquarters: 'Embu', lat: -0.54, lon: 37.4575 },
  { name: 'Garissa', headquarters: 'Garissa', lat: -0.453611, lon: 39.64 },
  { name: 'Homa Bay', headquarters: 'Homa Bay', lat: -0.527222, lon: 34.457222 },
  { name: 'Isiolo', headquarters: 'Isiolo', lat: 0.354722, lon: 37.582222 },
  { name: 'Kajiado', headquarters: 'Kajiado', lat: -1.8525, lon: 36.776944 },
  { name: 'Kakamega', headquarters: 'Kakamega', lat: 0.284167, lon: 34.752222 },
  { name: 'Kericho', headquarters: 'Kericho', lat: -0.367778, lon: 35.283056 },
  { name: 'Kiambu', headquarters: 'Kiambu', lat: -1.171389, lon: 36.835556 },
  { name: 'Kilifi', headquarters: 'Kilifi', lat: -3.630556, lon: 39.85 },
  { name: 'Kirinyaga', headquarters: 'Kerugoya / Kutus', lat: -0.498889, lon: 37.280278 },
  { name: 'Kisii', headquarters: 'Kisii', lat: -0.673889, lon: 34.772222 },
  { name: 'Kisumu', headquarters: 'Kisumu', lat: -0.102222, lon: 34.761667 },
  { name: 'Kitui', headquarters: 'Kitui', lat: -1.366944, lon: 38.010556 },
  { name: 'Kwale', headquarters: 'Kwale', lat: -4.173611, lon: 39.451944 },
  // County documents identify Rumuruti as Laikipia's gazetted headquarters.
  { name: 'Laikipia', headquarters: 'Rumuruti', lat: 0.26, lon: 36.536389 },
  { name: 'Lamu', headquarters: 'Lamu', lat: -2.268889, lon: 40.900833 },
  { name: 'Machakos', headquarters: 'Machakos', lat: -1.522222, lon: 37.265278 },
  { name: 'Makueni', headquarters: 'Wote', lat: -1.780833, lon: 37.628889 },
  { name: 'Mandera', headquarters: 'Mandera', lat: 3.941389, lon: 41.8625 },
  { name: 'Marsabit', headquarters: 'Marsabit', lat: 2.334722, lon: 37.990833 },
  { name: 'Meru', headquarters: 'Meru', lat: 0.046389, lon: 37.655833 },
  { name: 'Migori', headquarters: 'Migori', lat: -1.063333, lon: 34.473056 },
  { name: 'Mombasa', headquarters: 'Mombasa', lat: -4.054722, lon: 39.663611 },
  { name: "Murang'a", headquarters: "Murang'a", lat: -0.721111, lon: 37.1525 },
  { name: 'Nairobi City', headquarters: 'Nairobi', lat: -1.283333, lon: 36.816667 },
  { name: 'Nakuru', headquarters: 'Nakuru', lat: -0.307222, lon: 36.072222 },
  { name: 'Nandi', headquarters: 'Kapsabet', lat: 0.203889, lon: 35.105 },
  { name: 'Narok', headquarters: 'Narok', lat: -1.080833, lon: 35.871111 },
  { name: 'Nyamira', headquarters: 'Nyamira', lat: -0.563333, lon: 34.935833 },
  { name: 'Nyandarua', headquarters: 'Ol Kalou', lat: -0.264444, lon: 36.378889 },
  { name: 'Nyeri', headquarters: 'Nyeri', lat: -0.42, lon: 36.9475 },
  { name: 'Samburu', headquarters: 'Maralal', lat: 1.096667, lon: 36.698056 },
  { name: 'Siaya', headquarters: 'Siaya', lat: 0.060833, lon: 34.288056 },
  { name: 'Taita Taveta', headquarters: 'Mwatate', lat: -3.505, lon: 38.377222 },
  { name: 'Tana River', headquarters: 'Hola', lat: -1.499444, lon: 40.03 },
  { name: 'Tharaka Nithi', headquarters: 'Kathwana', lat: -0.331389, lon: 37.868611 },
  { name: 'Trans Nzoia', headquarters: 'Kitale', lat: 1.015833, lon: 35.006111 },
  { name: 'Turkana', headquarters: 'Lodwar', lat: 3.12, lon: 35.596389 },
  { name: 'Uasin Gishu', headquarters: 'Eldoret', lat: 0.520278, lon: 35.27 },
  { name: 'Vihiga', headquarters: 'Mbale', lat: 0.082222, lon: 34.738056 },
  { name: 'Wajir', headquarters: 'Wajir', lat: 1.747222, lon: 40.057222 },
  { name: 'West Pokot', headquarters: 'Kapenguria', lat: 1.238889, lon: 35.111944 },
]

export const SEARCH_RADII_KM = [8, 15, 30] as const
export type SearchRadius = (typeof SEARCH_RADII_KM)[number]

export type Ownership = 'public' | 'private' | 'community'

export interface ClinicRecord {
  id: string
  name?: string
  lat: number
  lon: number
  phone?: string
  website?: string
  openingHours?: string
  address?: string
  ownership?: Ownership
}

export interface Dentist extends ClinicRecord {
  distanceKm: number
}

// Straight-line distance between two points on Earth (haversine formula).
export function distanceKm(
  aLat: number,
  aLon: number,
  bLat: number,
  bLon: number,
): number {
  const earthRadiusKm = 6371
  const toRad = (degrees: number) => (degrees * Math.PI) / 180
  const dLat = toRad(bLat - aLat)
  const dLon = toRad(bLon - aLon)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) *
      Math.cos(toRad(bLat)) *
      Math.sin(dLon / 2) ** 2
  return earthRadiusKm * 2 * Math.asin(Math.sqrt(h))
}

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter'
const OVERPASS_QUERY_TIMEOUT_SECONDS = 12
const REQUEST_TIMEOUT_MS = 15_000

interface OverpassElement {
  type: 'node' | 'way' | 'relation'
  id: number
  lat?: number
  lon?: number
  center?: { lat: number; lon: number }
  tags?: Record<string, string>
}

export type OverpassFailure = 'rate-limit' | 'timeout' | 'unavailable'

export class OverpassError extends Error {
  readonly failure: OverpassFailure

  constructor(failure: OverpassFailure) {
    super(failure)
    this.name = 'OverpassError'
    this.failure = failure
  }
}

const cache = new Map<string, ClinicRecord[]>()

function getOwnership(value?: string): Ownership | undefined {
  switch (value?.trim().toLowerCase()) {
    case 'public':
    case 'government':
      return 'public'
    case 'private':
      return 'private'
    case 'religious':
    case 'community':
    case 'ngo':
      return 'community'
    default:
      return undefined
  }
}

function getWebsite(value?: string): string | undefined {
  if (!value) return undefined
  const trimmed = value.trim()
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`)
    return url.protocol === 'http:' || url.protocol === 'https:'
      ? url.toString()
      : undefined
  } catch {
    return undefined
  }
}

function getAddress(tags: Record<string, string>): string | undefined {
  if (tags['addr:full']) return tags['addr:full']
  const street = [tags['addr:housenumber'], tags['addr:street']]
    .filter(Boolean)
    .join(' ')
  const parts = [street, tags['addr:suburb'], tags['addr:city']].filter(Boolean)
  return parts.length > 0 ? parts.join(', ') : undefined
}

function toClinic(element: OverpassElement): ClinicRecord | undefined {
  const lat = element.lat ?? element.center?.lat
  const lon = element.lon ?? element.center?.lon
  if (lat === undefined || lon === undefined) return undefined
  const tags = element.tags ?? {}
  const phone = (tags.phone ?? tags['contact:phone'])?.split(/[;,]/)[0]?.trim()
  return {
    id: `osm:${element.type}/${element.id}`,
    name: tags.name ?? tags['name:en'] ?? undefined,
    lat,
    lon,
    phone: phone || undefined,
    website: getWebsite(tags.website ?? tags['contact:website']),
    openingHours: tags.opening_hours,
    address: getAddress(tags),
    ownership: getOwnership(tags['operator:type']),
  }
}

// A common merge point for Overpass and future curated clinic sources.
export function mergeDentistSources(
  lat: number,
  lon: number,
  radiusKm: number,
  sources: readonly (readonly ClinicRecord[])[],
): Dentist[] {
  const merged = new Map<string, ClinicRecord>()
  for (const source of sources) {
    for (const clinic of source) {
      const key = `${clinic.name?.trim().toLowerCase() ?? 'unnamed'}|${clinic.lat.toFixed(4)}|${clinic.lon.toFixed(4)}`
      const existing = merged.get(key)
      merged.set(key, existing ? {
        ...clinic,
        ...existing,
        name: existing.name ?? clinic.name,
        phone: existing.phone ?? clinic.phone,
        website: existing.website ?? clinic.website,
        openingHours: existing.openingHours ?? clinic.openingHours,
        address: existing.address ?? clinic.address,
        ownership: existing.ownership ?? clinic.ownership,
      } : clinic)
    }
  }

  return [...merged.values()]
    .map((clinic) => ({
      ...clinic,
      distanceKm: distanceKm(lat, lon, clinic.lat, clinic.lon),
    }))
    .filter((clinic) => clinic.distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm)
}

export async function findDentistsNear(
  lat: number,
  lon: number,
  radiusKm: SearchRadius,
  signal?: AbortSignal,
): Promise<Dentist[]> {
  // Round before sending the point; distances are still calculated locally.
  const queryLat = Number(lat.toFixed(2))
  const queryLon = Number(lon.toFixed(2))
  const cacheKey = `${queryLat},${queryLon},${radiusKm}`
  let clinics = cache.get(cacheKey)

  if (!clinics) {
    const around = `around:${radiusKm * 1000},${queryLat},${queryLon}`
    const query =
      `[out:json][timeout:${OVERPASS_QUERY_TIMEOUT_SECONDS}];(` +
      `nwr["amenity"="dentist"](${around});` +
      `nwr["healthcare"="dentist"](${around});` +
      `nwr["healthcare:speciality"="dentistry"](${around});` +
      ');out center tags qt;'

    const controller = new AbortController()
    let timedOut = false
    const timeout = setTimeout(() => {
      timedOut = true
      controller.abort()
    }, REQUEST_TIMEOUT_MS)
    const abortRequest = () => controller.abort()
    signal?.addEventListener('abort', abortRequest, { once: true })
    if (signal?.aborted) controller.abort()

    try {
      let response: Response
      try {
        response = await fetch(OVERPASS_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
          body: new URLSearchParams({ data: query }),
          signal: controller.signal,
        })
      } catch (error) {
        if (signal?.aborted) throw error
        throw new OverpassError(timedOut ? 'timeout' : 'unavailable')
      }

      if (response.status === 429) throw new OverpassError('rate-limit')
      if (response.status === 504) throw new OverpassError('timeout')
      if (!response.ok) throw new OverpassError('unavailable')

      const data = (await response.json()) as {
        elements?: OverpassElement[]
        remark?: string
      }
      if (data.remark && /timed out|timeout/i.test(data.remark)) {
        throw new OverpassError('timeout')
      }
      if (!Array.isArray(data.elements)) throw new OverpassError('unavailable')

      const seen = new Set<string>()
      clinics = []
      for (const element of data.elements) {
        const clinic = toClinic(element)
        if (!clinic) continue
        const key = `${clinic.name?.trim().toLowerCase() ?? 'unnamed'}|${clinic.lat.toFixed(3)}|${clinic.lon.toFixed(3)}`
        if (seen.has(key)) continue
        seen.add(key)
        clinics.push(clinic)
      }
      if (clinics.length > 0) cache.set(cacheKey, clinics)
    } finally {
      clearTimeout(timeout)
      signal?.removeEventListener('abort', abortRequest)
    }
  }

  return mergeDentistSources(lat, lon, radiusKm, [clinics])
}
