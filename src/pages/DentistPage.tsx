// src/pages/DentistPage.tsx — Stage 10.1: the Find-a-Dentist page.
//
// The simple concept:
//  1. pick a starting point — your location, or a city chip
//  2. ask OpenStreetMap for dental clinics within 8 km
//  3. show them nearest-first beside a map; click one to zoom to it

import { useState } from 'react'
import { CITIES, findDentistsNear } from '../lib/dentists'
import type { City, Dentist } from '../lib/dentists'
import DentistMap from '../components/DentistMap'

type Status = 'idle' | 'loading' | 'done' | 'error'

export default function DentistPage() {
  const [center, setCenter] = useState<City>(CITIES[0])
  const [dentists, setDentists] = useState<Dentist[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [notice, setNotice] = useState('')

  async function searchAt(lat: number, lon: number) {
    setStatus('loading')
    setSelectedId(null)
    try {
      setDentists(await findDentistsNear(lat, lon))
      setStatus('done')
    } catch {
      setDentists([])
      setStatus('error')
    }
  }

  function pickCity(city: City) {
    setNotice('')
    setCenter(city)
    void searchAt(city.lat, city.lon)
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setNotice('This browser cannot share your location — pick a city instead.')
      return
    }
    setNotice('Asking your browser for your location…')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const you: City = {
          name: 'Your location',
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        }
        setNotice('')
        setCenter(you)
        void searchAt(you.lat, you.lon)
      },
      () => {
        setNotice('Location was denied or unavailable — pick a city instead.')
      },
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">Find a dentist near you</h1>
      <p className="mt-2 text-slate-600">
        Dental clinics mapped in OpenStreetMap, nearest first. Always call
        before you travel — details can change.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button
          onClick={useMyLocation}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700"
        >
          Use my location
        </button>
        {CITIES.map((city) => (
          <button
            key={city.name}
            onClick={() => pickCity(city)}
            className={
              center.name === city.name
                ? 'rounded-full border border-emerald-600 bg-emerald-600 px-3 py-1.5 text-sm text-white'
                : 'rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-slate-400'
            }
          >
            {city.name}
          </button>
        ))}
      </div>

      {notice && <p className="mt-3 text-sm text-amber-700">{notice}</p>}
      {status === 'loading' && (
        <p className="mt-3 text-sm text-slate-500">Searching OpenStreetMap…</p>
      )}
      {status === 'error' && (
        <p className="mt-3 text-sm text-red-700">
          The OpenStreetMap search service did not answer. Wait a moment and
          try again — nothing is broken.
        </p>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
          {status === 'done' && dentists.length === 0 && (
            <p className="text-sm text-slate-500">
              No dental clinics tagged within 8 km of {center.name}. Try a
              bigger city.
            </p>
          )}
          {dentists.map((dentist) => (
            <div
              key={dentist.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedId(dentist.id)}
              className={
                selectedId === dentist.id
                  ? 'cursor-pointer rounded-xl border border-emerald-500 bg-emerald-50 p-3'
                  : 'cursor-pointer rounded-xl border border-slate-200 bg-white p-3 hover:border-slate-400'
              }
            >
              <span className="font-semibold">{dentist.name}</span>
              <span className="ml-2 text-sm text-slate-500">
                {dentist.distanceKm.toFixed(1)} km
              </span>
              {dentist.phone && (
                <a
                  href={`tel:${dentist.phone}`}
                  className="block text-sm text-blue-700 underline"
                >
                  Call {dentist.phone}
                </a>
              )}
              {dentist.openingHours && (
                <span className="block text-sm text-slate-500">
                  {dentist.openingHours}
                </span>
              )}
              {dentist.address && (
                <span className="block text-sm text-slate-500">
                  {dentist.address}
                </span>
              )}
            </div>
          ))}
        </div>
        <DentistMap
          center={center}
          dentists={dentists}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
    </div>
  )
}