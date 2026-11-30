import { z } from 'zod'

// Max photos a single location can hold, by plan. The add/edit form enforces the effective cap
// based on the signed-in user's premium flag; the schema below allows up to the premium cap so a
// premium user's submission validates.
export const FREE_MAX_LOCATION_IMAGES = 5
export const PREMIUM_MAX_LOCATION_IMAGES = 10

// Max tags per location, by plan — same pattern as the photo caps above. The DB has a hard CHECK at
// the premium cap (supabase/migrations/0009_location_tags.sql).
export const FREE_MAX_LOCATION_TAGS = 5
export const PREMIUM_MAX_LOCATION_TAGS = 10

const TagSchema = z.string().trim().min(2, 'Tags must be at least 2 characters').max(40, 'Tags can be up to 40 characters')

export const LocationSchema = z.object({
  id: z.string(),
  name: z.string().min(2, 'Name must be at least 2 characters').max(80),
  country: z.string().min(2, 'Country must be at least 2 characters').max(60),
  tags: z.array(z.string()).default([]),
  priority: z
    .number()
    .int()
    .min(1, 'Priority must be between 1 and 5')
    .max(5, 'Priority must be between 1 and 5'),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  notes: z.string().max(500).optional(),
  images: z.array(z.string().url()).default([]),
  color: z.string().max(32).optional(),
  emoji: z.string().max(16).optional(),
  icon: z.string().max(40).optional(),
  visited: z.boolean().default(false),
  createdAt: z.string(),
})
export type Location = z.infer<typeof LocationSchema>

export const LocationListSchema = z.array(LocationSchema)

export const LocationFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80),
  country: z.string().min(2, 'Country must be at least 2 characters').max(60),
  tags: z
    .array(TagSchema)
    .min(1, 'Add at least one tag')
    .max(PREMIUM_MAX_LOCATION_TAGS, `Up to ${PREMIUM_MAX_LOCATION_TAGS} tags`),
  priority: z.coerce
    .number()
    .int()
    .min(1, 'Select a priority rating')
    .max(5, 'Priority must be between 1 and 5'),
  latitude: z.coerce
    .number()
    .min(-90, 'Latitude must be between -90 and 90')
    .max(90, 'Latitude must be between -90 and 90'),
  longitude: z.coerce
    .number()
    .min(-180, 'Longitude must be between -180 and 180')
    .max(180, 'Longitude must be between -180 and 180'),
  notes: z.string().max(500).optional(),
  images: z
    .array(z.string().url())
    .max(PREMIUM_MAX_LOCATION_IMAGES, `Up to ${PREMIUM_MAX_LOCATION_IMAGES} images`)
    .default([]),
  color: z.string().max(32).optional(),
  emoji: z.string().max(16).optional(),
  icon: z.string().max(40).optional(),
})
export type LocationFormValues = z.infer<typeof LocationFormSchema>

export const NominatimResultSchema = z.object({
  display_name: z.string(),
  lat: z.string(),
  lon: z.string(),
  address: z
    .object({
      country: z.string().optional(),
      // ISO 3166-1 alpha-2, lower case — maps the (often local-language) `country` to src/data/countries.ts.
      country_code: z.string().optional(),
    })
    .optional(),
})
export const NominatimResultsSchema = z.array(NominatimResultSchema)

// /reverse returns a single place (or `{ error }` over open sea). `name` is empty for plain streets/addresses, so the
// settlement fields are the fallback for a readable place name.
export const NominatimReverseResultSchema = z.object({
  name: z.string().optional(),
  display_name: z.string(),
  address: z
    .object({
      country: z.string().optional(),
      country_code: z.string().optional(),
      city: z.string().optional(),
      town: z.string().optional(),
      village: z.string().optional(),
      hamlet: z.string().optional(),
      suburb: z.string().optional(),
      county: z.string().optional(),
      state: z.string().optional(),
    })
    .optional(),
})
export type NominatimResult = z.infer<typeof NominatimResultSchema>
