import { useMemo } from 'react'
import { useLocations } from '../context/LocationContext'
import { findCountry } from '../data/countries'
import type { Location } from '../types/location'
import { LocationImage } from '../components/LocationImage'
import { TagChips } from '../components/TagChips'
import { Skeleton } from '../components/Skeleton'
import { CountryFlag } from '../components/CountryFlag'

interface CountryGroup {
  country: string
  /** ISO code when the country is in the list (drives the flag); undefined for unknown text. */
  code?: string
  locations: Location[]
}

/**
 * Groups visited locations by country. Countries go through `findCountry` so spellings that mean the same place
 * ("USA" / "United States", "Deutschland" / "Germany") land under one heading with the list's name; anything the
 * list doesn't know is grouped by its own text, case-insensitively.
 */
function groupByCountry(locations: Location[]): CountryGroup[] {
  const groups = new Map<string, CountryGroup>()
  for (const loc of locations) {
    const known = findCountry(loc.country)
    const country = known?.name ?? (loc.country.trim() || 'Unknown')
    const key = known ? `code:${known.code}` : `text:${country.toLowerCase()}`
    const group = groups.get(key) ?? { country, code: known?.code, locations: [] }
    group.locations.push(loc)
    groups.set(key, group)
  }
  const sorted = [...groups.values()].sort((a, b) => a.country.localeCompare(b.country, undefined, { sensitivity: 'base' }))
  for (const group of sorted) group.locations.sort((a, b) => a.name.localeCompare(b.name))
  return sorted
}

/** Every bucket-list location the user marked as visited, under a heading per country (A→Z). */
export function DiscoveredView() {
  const { locations, isLoading } = useLocations()
  const groups = useMemo(() => groupByCountry(locations.filter((loc) => loc.visited)), [locations])

  return (
    <div className="trip-scroll h-full overflow-y-auto bg-mist-light dark:bg-ink">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 lg:py-10">
        <h1 className="font-display text-xl font-semibold text-ink dark:text-mist-light">Discovered</h1>

        {isLoading && locations.length === 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-48" />
            ))}
          </div>
        ) : groups.length === 0 ? (
          <p className="text-sm text-ink/60 dark:text-mist-light/60">
            Nothing discovered yet — mark a location as visited on the map and it’ll show up here.
          </p>
        ) : (
          groups.map(({ country, code, locations: countryLocations }, idx) => (
            <section key={country} aria-labelledby={`discovered-country-${idx}`}>
              <h2
                id={`discovered-country-${idx}`}
                className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-ink dark:text-mist-light"
              >
                {code && <CountryFlag code={code} className="h-[18px] w-6" />}
                {country}
              </h2>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {countryLocations.map((loc) => (
                  <li
                    key={loc.id}
                    className="flex flex-col rounded-2xl border border-white/50 bg-white/45 p-2 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06]"
                  >
                    <LocationImage src={loc.images[0]} alt={loc.name} className="mb-2 h-28 w-full rounded-xl object-cover sm:h-36" />
                    <h3 className="line-clamp-2 px-1 font-display text-sm font-semibold leading-snug text-ink dark:text-mist-light">
                      {loc.name}
                    </h3>
                    <TagChips
                      tags={loc.tags}
                      limit={2}
                      className="mt-1.5 px-1 pb-1"
                      chipClassName="rounded-full bg-harbor/10 px-2 py-0.5 text-[11px] font-medium text-harbor dark:text-harbor-light"
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  )
}
