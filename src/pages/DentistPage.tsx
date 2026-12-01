import { useEffect, useRef, useState } from 'react'
import { MapPin, Phone, ExternalLink, Navigation, Search, TriangleAlert } from 'lucide-react'
import { useI18n } from '@/i18n/LanguageContext'
import { Button } from '@/components/ui/Button'
import DentistMap from '@/components/DentistMap'
import {
  COUNTIES,
  findDentistsNear,
  OverpassError,
  SEARCH_RADII_KM,
} from '@/lib/dentists'
import type { County, Dentist, SearchRadius } from '@/lib/dentists'

type SearchCenter = { name: string; lat: number; lon: number }
type SearchStatus = 'idle' | 'loading' | 'done' | 'error'
type Filter = 'all' | 'public' | 'private' | 'community' | 'unlisted'

function interpolate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))
}

export default function DentistPage() {
  const { dict } = useI18n()
  const copy = dict.dentist
  const [center, setCenter] = useState<SearchCenter | null>(null)
  const [selectedCounty, setSelectedCounty] = useState('')
  const [radius, setRadius] = useState<SearchRadius>(8)
  const [dentists, setDentists] = useState<Dentist[]>([])
  const [status, setStatus] = useState<SearchStatus>('idle')
  const [failure, setFailure] = useState<'rate-limit' | 'timeout' | 'unavailable'>('unavailable')
  const [notice, setNotice] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const activeRequest = useRef<AbortController | null>(null)
  const cardRefs = useRef(new Map<string, HTMLLIElement>())

  useEffect(() => () => activeRequest.current?.abort(), [])

  async function searchAt(nextCenter: SearchCenter, nextRadius = radius) {
    activeRequest.current?.abort()
    const request = new AbortController()
    activeRequest.current = request
    setCenter(nextCenter)
    setStatus('loading')
    setNotice('')
    setSelectedId(null)
    setDentists([])
    try {
      const results = await findDentistsNear(nextCenter.lat, nextCenter.lon, nextRadius, request.signal)
      if (request.signal.aborted) return
      setDentists(results)
      setStatus('done')
    } catch (error) {
      if (request.signal.aborted) return
      const kind = error instanceof OverpassError ? error.failure : 'unavailable'
      setFailure(kind)
      setStatus('error')
    }
  }

  function chooseCounty(county: County) {
    setSelectedCounty(county.name)
    void searchAt({ name: county.name, lat: county.lat, lon: county.lon })
  }

  function changeRadius(value: string) {
    const next = Number(value) as SearchRadius
    if (!SEARCH_RADII_KM.includes(next)) return
    setRadius(next)
    if (center) void searchAt(center, next)
  }

  function useMyLocation() {
    setNotice(copy.locationRequesting)
    if (!navigator.geolocation) {
      setNotice(copy.locationUnsupported)
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setSelectedCounty('')
        void searchAt({ name: copy.yourLocation, lat: coords.latitude, lon: coords.longitude })
      },
      (error) => {
        setNotice(error.code === error.PERMISSION_DENIED
          ? copy.locationDenied
          : error.code === error.TIMEOUT ? copy.locationTimeout : copy.locationUnavailable)
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 60_000 },
    )
  }

  function selectClinic(id: string) {
    setSelectedId(id)
    cardRefs.current.get(id)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  const filters: Filter[] = ['all', 'public', 'private', 'community', 'unlisted']
  const counts: Record<Filter, number> = {
    all: dentists.length,
    public: dentists.filter((item) => item.ownership === 'public').length,
    private: dentists.filter((item) => item.ownership === 'private').length,
    community: dentists.filter((item) => item.ownership === 'community').length,
    unlisted: dentists.filter((item) => !item.ownership).length,
  }
  const visibleDentists = dentists.filter((item) => filter === 'all' ||
    (filter === 'unlisted' ? !item.ownership : item.ownership === filter))
  const centerLabel = selectedCounty || copy.yourLocation
  const statusMessage = status === 'loading'
    ? copy.searching
    : status === 'done' && center
      ? interpolate(dentists.length === 1 ? copy.resultsOne : copy.resultsMany, {
          count: dentists.length, radius, place: centerLabel,
        })
      : status === 'error' ? copy[ failure === 'rate-limit' ? 'errorRateLimit' : failure === 'timeout' ? 'errorTimeout' : 'errorUnavailable' ] : ''

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">{copy.eyebrow}</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{copy.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{copy.lead}</p>
      </header>

      <section aria-label={copy.title} className="mt-7 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-line sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button type="button" variant="primary" onClick={useMyLocation}>
            <MapPin className="h-4 w-4" aria-hidden="true" />{copy.useMyLocation}
          </Button>
          <p className="text-sm leading-relaxed text-muted">{copy.locationPrivacy}</p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="dentist-county" className="mb-1.5 block text-sm font-bold text-ink">{copy.countyLabel}</label>
            <select id="dentist-county" value={selectedCounty} onChange={(event) => {
              const county = COUNTIES.find((item) => item.name === event.target.value)
              if (county) chooseCounty(county)
            }} className="h-11 w-full rounded-xl border border-line bg-ivory px-3 text-ink focus:border-deep-teal/50 focus:outline-none focus:ring-2 focus:ring-deep-teal/20">
              <option value="">{copy.countyPlaceholder}</option>
              {COUNTIES.map((county) => <option key={county.name} value={county.name}>{county.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="dentist-radius" className="mb-1.5 block text-sm font-bold text-ink">{copy.radiusLabel}</label>
            <select id="dentist-radius" value={radius} onChange={(event) => changeRadius(event.target.value)} className="h-11 w-full rounded-xl border border-line bg-ivory px-3 text-ink focus:border-deep-teal/50 focus:outline-none focus:ring-2 focus:ring-deep-teal/20">
              {SEARCH_RADII_KM.map((value) => <option key={value} value={value}>{copy.radiusOptions[value]}</option>)}
            </select>
          </div>
        </div>
      </section>

      {notice && <p role="status" className="mt-4 rounded-xl bg-sand/60 p-3 text-sm text-ink">{notice}</p>}
      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">{statusMessage}</p>
      {status === 'idle' && <p className="mt-5 text-sm text-muted">{copy.chooseCountyHint}</p>}
      {status === 'loading' && <p className="mt-5 flex items-center gap-2 text-sm text-muted"><Search className="h-4 w-4 animate-pulse" aria-hidden="true" />{copy.searching}</p>}
      {status === 'error' && <div role="alert" className="mt-5 flex flex-col items-start gap-3 rounded-2xl bg-sand/60 p-4 ring-1 ring-line sm:flex-row sm:items-center">
        <p className="text-sm leading-relaxed text-ink"><strong>{copy.errorTitle}.</strong> {failure === 'rate-limit' ? copy.errorRateLimit : failure === 'timeout' ? copy.errorTimeout : copy.errorUnavailable}</p>
        {center && <Button type="button" size="sm" variant="secondary" onClick={() => void searchAt(center)}>{copy.retry}</Button>}
      </div>}

      {status === 'done' && <>
        <section className="mt-7" aria-labelledby="dentist-list-title">
          <h2 id="dentist-list-title" className="text-xl font-extrabold text-ink">{copy.clinicListTitle}</h2>
          <p className="mt-1 text-sm text-muted">{statusMessage}</p>
          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-bold text-ink">{copy.filterLabel}</legend>
            <div className="flex flex-wrap gap-2">
              {filters.map((key) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)} className={`rounded-full px-3 py-2 text-sm font-semibold ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70 ${filter === key ? 'bg-deep-teal text-white ring-deep-teal' : 'bg-white text-deep-teal ring-line hover:bg-deep-teal/5'}`}>
                {interpolate(copy.filterCount, { label: copy.filters[key], count: counts[key] })}
              </button>)}
            </div>
          </fieldset>
        </section>

        <div className="mt-5 grid min-w-0 gap-5 lg:grid-cols-2">
          <div>
            {dentists.length === 0 && <div className="mb-3 rounded-2xl bg-sand/50 p-5 ring-1 ring-line">
              <h3 className="font-bold text-ink">{copy.emptyTitle}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{copy.emptyBody}</p>
            </div>}
            <ul aria-label={copy.mapAlternative} className="max-h-[32rem] space-y-3 overflow-y-auto pr-1">
            {dentists.length > 0 && visibleDentists.length === 0 && <li className="rounded-xl border border-line bg-white p-4 text-sm text-muted">{copy.emptyFilter}</li>}
            {visibleDentists.map((clinic) => <li key={clinic.id} ref={(node) => {
              if (node) cardRefs.current.set(clinic.id, node)
              else cardRefs.current.delete(clinic.id)
            }} className={`rounded-2xl bg-white p-4 shadow-soft ring-1 transition-colors ${selectedId === clinic.id ? 'ring-2 ring-deep-teal' : 'ring-line'}`}>
              <button type="button" onClick={() => setSelectedId(clinic.id)} aria-pressed={selectedId === clinic.id} className="w-full rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70">
                <span className="block font-bold text-ink">{clinic.name || copy.clinicNameMissing}</span>
                <span className="mt-1 block text-sm text-muted">{clinic.distanceKm.toFixed(1)} {copy.distanceUnit} · {clinic.ownership ? copy.ownership[clinic.ownership] : copy.ownership.unlisted}</span>
              </button>
              {clinic.address && <p className="mt-3 text-sm text-muted"><span className="font-semibold text-ink">{copy.addressLabel}:</span> {clinic.address}</p>}
              {clinic.openingHours && <p className="mt-1 text-sm text-muted"><span className="font-semibold text-ink">{copy.hoursLabel}:</span> {clinic.openingHours}</p>}
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                {clinic.phone && <a className="inline-flex items-center gap-1.5 text-deep-teal underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70" href={`tel:${clinic.phone}`}><Phone className="h-4 w-4" aria-hidden="true" />{copy.call}</a>}
                {clinic.website && <a className="inline-flex items-center gap-1.5 text-deep-teal underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70" href={clinic.website} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" aria-hidden="true" />{copy.website}</a>}
                <a className="inline-flex items-center gap-1.5 text-deep-teal underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70" href={`https://www.google.com/maps/dir/?api=1&destination=${clinic.lat},${clinic.lon}`} target="_blank" rel="noopener noreferrer"><Navigation className="h-4 w-4" aria-hidden="true" />{copy.directions}</a>
              </div>
            </li>)}
            </ul>
          </div>
          <div className="min-w-0">
            {center && <DentistMap center={center} centerLabel={centerLabel} dentists={dentists} selectedId={selectedId} mapLabel={copy.mapLabel} unnamedClinicLabel={copy.clinicNameMissing} contributorsLabel={copy.mapContributors} onSelect={selectClinic} />}
            <p className="mt-2 text-xs leading-relaxed text-muted">{copy.osmReminder}</p>
          </div>
        </div>
      </>}

      <aside className="mt-10 flex items-start gap-3 rounded-2xl bg-terra-deep p-5 text-white">
        <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div><h2 className="font-bold">{copy.emergencyTitle}</h2><p className="mt-1 text-sm leading-relaxed text-white/90">{copy.emergencyBody}</p></div>
      </aside>
    </main>
  )
}
