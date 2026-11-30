/**
 * Every country/territory in ISO 3166-1 (plus Kosovo, which has the widely used user-assigned code XK), with
 * its flag. Names are the common English short names travellers use ("Vietnam", "South Korea", "Czechia");
 * `aliases` catch other spellings — official names, abbreviations and the local-language names Nominatim
 * sometimes returns — so `findCountry` can map free text (old data, geocoder results) back to one entry.
 *
 * Flags come in two forms:
 * - `flag` — the emoji (built from the code's regional-indicator letters). Windows doesn't draw flag emoji
 *   (it shows the two letters instead), so prefer the image for anything visible.
 * - `flagImageUrl(code)` / `<CountryFlag>` — a small PNG from flagcdn.com, keyed by the same code.
 */

export interface Country {
  /** ISO 3166-1 alpha-2, upper case (e.g. "JP"). */
  code: string
  name: string
  /** Flag emoji, e.g. "🇯🇵". */
  flag: string
  aliases: string[]
}

type RawCountry = [code: string, name: string, aliases?: string[]]

const RAW_COUNTRIES: RawCountry[] = [
  ['AF', 'Afghanistan'],
  ['AX', 'Åland Islands', ['Aland Islands', 'Aland']],
  ['AL', 'Albania', ['Shqipëria']],
  ['DZ', 'Algeria'],
  ['AS', 'American Samoa'],
  ['AD', 'Andorra'],
  ['AO', 'Angola'],
  ['AI', 'Anguilla'],
  ['AQ', 'Antarctica'],
  ['AG', 'Antigua and Barbuda', ['Antigua']],
  ['AR', 'Argentina'],
  ['AM', 'Armenia'],
  ['AW', 'Aruba'],
  ['AU', 'Australia'],
  ['AT', 'Austria', ['Österreich']],
  ['AZ', 'Azerbaijan'],
  ['BS', 'Bahamas', ['The Bahamas']],
  ['BH', 'Bahrain'],
  ['BD', 'Bangladesh'],
  ['BB', 'Barbados'],
  ['BY', 'Belarus'],
  ['BE', 'Belgium', ['België', 'Belgique']],
  ['BZ', 'Belize'],
  ['BJ', 'Benin'],
  ['BM', 'Bermuda'],
  ['BT', 'Bhutan'],
  ['BO', 'Bolivia'],
  ['BQ', 'Caribbean Netherlands', ['Bonaire', 'Bonaire, Sint Eustatius and Saba']],
  ['BA', 'Bosnia and Herzegovina', ['Bosnia', 'Bosna i Hercegovina']],
  ['BW', 'Botswana'],
  ['BV', 'Bouvet Island'],
  ['BR', 'Brazil', ['Brasil']],
  ['IO', 'British Indian Ocean Territory'],
  ['VG', 'British Virgin Islands'],
  ['BN', 'Brunei', ['Brunei Darussalam']],
  ['BG', 'Bulgaria', ['България']],
  ['BF', 'Burkina Faso'],
  ['BI', 'Burundi'],
  ['CV', 'Cape Verde', ['Cabo Verde']],
  ['KH', 'Cambodia'],
  ['CM', 'Cameroon'],
  ['CA', 'Canada'],
  ['KY', 'Cayman Islands'],
  ['CF', 'Central African Republic'],
  ['TD', 'Chad'],
  ['CL', 'Chile'],
  ['CN', 'China', ['中国']],
  ['CX', 'Christmas Island'],
  ['CC', 'Cocos (Keeling) Islands', ['Cocos Islands']],
  ['CO', 'Colombia'],
  ['KM', 'Comoros'],
  ['CG', 'Republic of the Congo', ['Congo', 'Congo-Brazzaville']],
  ['CD', 'DR Congo', ['Democratic Republic of the Congo', 'Congo-Kinshasa', 'DRC']],
  ['CK', 'Cook Islands'],
  ['CR', 'Costa Rica'],
  ['CI', "Côte d'Ivoire", ['Ivory Coast']],
  ['HR', 'Croatia', ['Hrvatska']],
  ['CU', 'Cuba'],
  ['CW', 'Curaçao'],
  ['CY', 'Cyprus'],
  ['CZ', 'Czechia', ['Czech Republic', 'Česko']],
  ['DK', 'Denmark', ['Danmark']],
  ['DJ', 'Djibouti'],
  ['DM', 'Dominica'],
  ['DO', 'Dominican Republic'],
  ['EC', 'Ecuador'],
  ['EG', 'Egypt', ['مصر']],
  ['SV', 'El Salvador'],
  ['GQ', 'Equatorial Guinea'],
  ['ER', 'Eritrea'],
  ['EE', 'Estonia', ['Eesti']],
  ['SZ', 'Eswatini', ['Swaziland']],
  ['ET', 'Ethiopia'],
  ['FK', 'Falkland Islands'],
  ['FO', 'Faroe Islands'],
  ['FJ', 'Fiji'],
  ['FI', 'Finland', ['Suomi']],
  ['FR', 'France'],
  ['GF', 'French Guiana'],
  ['PF', 'French Polynesia', ['Tahiti']],
  ['TF', 'French Southern Territories'],
  ['GA', 'Gabon'],
  ['GM', 'Gambia', ['The Gambia']],
  ['GE', 'Georgia', ['საქართველო']],
  ['DE', 'Germany', ['Deutschland']],
  ['GH', 'Ghana'],
  ['GI', 'Gibraltar'],
  ['GR', 'Greece', ['Ελλάς', 'Ελλάδα', 'Hellas']],
  ['GL', 'Greenland'],
  ['GD', 'Grenada'],
  ['GP', 'Guadeloupe'],
  ['GU', 'Guam'],
  ['GT', 'Guatemala'],
  ['GG', 'Guernsey'],
  ['GN', 'Guinea'],
  ['GW', 'Guinea-Bissau'],
  ['GY', 'Guyana'],
  ['HT', 'Haiti'],
  ['HM', 'Heard Island and McDonald Islands'],
  ['VA', 'Vatican City', ['Holy See', 'Vatican']],
  ['HN', 'Honduras'],
  ['HK', 'Hong Kong'],
  ['HU', 'Hungary', ['Magyarország']],
  ['IS', 'Iceland', ['Ísland']],
  ['IN', 'India', ['Bharat']],
  ['ID', 'Indonesia'],
  ['IR', 'Iran'],
  ['IQ', 'Iraq'],
  ['IE', 'Ireland', ['Éire', 'Republic of Ireland']],
  ['IM', 'Isle of Man'],
  ['IL', 'Israel', ['ישראל']],
  ['IT', 'Italy', ['Italia']],
  ['JM', 'Jamaica'],
  ['JP', 'Japan', ['日本']],
  ['JE', 'Jersey'],
  ['JO', 'Jordan'],
  ['KZ', 'Kazakhstan'],
  ['KE', 'Kenya'],
  ['KI', 'Kiribati'],
  ['KP', 'North Korea'],
  ['KR', 'South Korea', ['Korea', 'Republic of Korea', '대한민국']],
  ['XK', 'Kosovo'],
  ['KW', 'Kuwait'],
  ['KG', 'Kyrgyzstan'],
  ['LA', 'Laos'],
  ['LV', 'Latvia', ['Latvija']],
  ['LB', 'Lebanon'],
  ['LS', 'Lesotho'],
  ['LR', 'Liberia'],
  ['LY', 'Libya'],
  ['LI', 'Liechtenstein'],
  ['LT', 'Lithuania', ['Lietuva']],
  ['LU', 'Luxembourg'],
  ['MO', 'Macau', ['Macao']],
  ['MG', 'Madagascar'],
  ['MW', 'Malawi'],
  ['MY', 'Malaysia'],
  ['MV', 'Maldives'],
  ['ML', 'Mali'],
  ['MT', 'Malta'],
  ['MH', 'Marshall Islands'],
  ['MQ', 'Martinique'],
  ['MR', 'Mauritania'],
  ['MU', 'Mauritius'],
  ['YT', 'Mayotte'],
  ['MX', 'Mexico', ['México']],
  ['FM', 'Micronesia'],
  ['MD', 'Moldova'],
  ['MC', 'Monaco'],
  ['MN', 'Mongolia'],
  ['ME', 'Montenegro', ['Crna Gora']],
  ['MS', 'Montserrat'],
  ['MA', 'Morocco', ['Maroc']],
  ['MZ', 'Mozambique'],
  ['MM', 'Myanmar', ['Burma']],
  ['NA', 'Namibia'],
  ['NR', 'Nauru'],
  ['NP', 'Nepal'],
  ['NL', 'Netherlands', ['The Netherlands', 'Holland', 'Nederland']],
  ['NC', 'New Caledonia'],
  ['NZ', 'New Zealand', ['Aotearoa']],
  ['NI', 'Nicaragua'],
  ['NE', 'Niger'],
  ['NG', 'Nigeria'],
  ['NU', 'Niue'],
  ['NF', 'Norfolk Island'],
  ['MK', 'North Macedonia', ['Macedonia']],
  ['MP', 'Northern Mariana Islands'],
  ['NO', 'Norway', ['Norge']],
  ['OM', 'Oman'],
  ['PK', 'Pakistan'],
  ['PW', 'Palau'],
  ['PS', 'Palestine', ['State of Palestine', 'Palestinian Territories']],
  ['PA', 'Panama'],
  ['PG', 'Papua New Guinea'],
  ['PY', 'Paraguay'],
  ['PE', 'Peru', ['Perú']],
  ['PH', 'Philippines'],
  ['PN', 'Pitcairn Islands'],
  ['PL', 'Poland', ['Polska']],
  ['PT', 'Portugal'],
  ['PR', 'Puerto Rico'],
  ['QA', 'Qatar'],
  ['RE', 'Réunion'],
  ['RO', 'Romania', ['România']],
  ['RU', 'Russia', ['Russian Federation', 'Россия']],
  ['RW', 'Rwanda'],
  ['BL', 'Saint Barthélemy', ['St. Barts', 'St Barts']],
  ['SH', 'Saint Helena, Ascension and Tristan da Cunha', ['Saint Helena']],
  ['KN', 'Saint Kitts and Nevis'],
  ['LC', 'Saint Lucia'],
  ['MF', 'Saint Martin'],
  ['PM', 'Saint Pierre and Miquelon'],
  ['VC', 'Saint Vincent and the Grenadines'],
  ['WS', 'Samoa'],
  ['SM', 'San Marino'],
  ['ST', 'São Tomé and Príncipe'],
  ['SA', 'Saudi Arabia'],
  ['SN', 'Senegal'],
  ['RS', 'Serbia', ['Srbija', 'Србија']],
  ['SC', 'Seychelles'],
  ['SL', 'Sierra Leone'],
  ['SG', 'Singapore'],
  ['SX', 'Sint Maarten'],
  ['SK', 'Slovakia', ['Slovensko']],
  ['SI', 'Slovenia', ['Slovenija']],
  ['SB', 'Solomon Islands'],
  ['SO', 'Somalia'],
  ['ZA', 'South Africa'],
  ['GS', 'South Georgia and the South Sandwich Islands', ['South Georgia']],
  ['SS', 'South Sudan'],
  ['ES', 'Spain', ['España']],
  ['LK', 'Sri Lanka'],
  ['SD', 'Sudan'],
  ['SR', 'Suriname'],
  ['SJ', 'Svalbard and Jan Mayen', ['Svalbard']],
  ['SE', 'Sweden', ['Sverige']],
  ['CH', 'Switzerland', ['Schweiz', 'Suisse', 'Svizzera']],
  ['SY', 'Syria'],
  ['TW', 'Taiwan'],
  ['TJ', 'Tajikistan'],
  ['TZ', 'Tanzania'],
  ['TH', 'Thailand', ['ประเทศไทย']],
  ['TL', 'Timor-Leste', ['East Timor']],
  ['TG', 'Togo'],
  ['TK', 'Tokelau'],
  ['TO', 'Tonga'],
  ['TT', 'Trinidad and Tobago'],
  ['TN', 'Tunisia'],
  ['TR', 'Turkey', ['Türkiye']],
  ['TM', 'Turkmenistan'],
  ['TC', 'Turks and Caicos Islands'],
  ['TV', 'Tuvalu'],
  ['UG', 'Uganda'],
  ['UA', 'Ukraine', ['Україна']],
  ['AE', 'United Arab Emirates', ['UAE']],
  ['GB', 'United Kingdom', ['UK', 'Great Britain', 'Britain', 'England', 'Scotland', 'Wales', 'Northern Ireland']],
  ['US', 'United States', ['USA', 'US', 'United States of America', 'America']],
  ['UM', 'U.S. Outlying Islands', ['United States Minor Outlying Islands']],
  ['UY', 'Uruguay'],
  ['UZ', 'Uzbekistan'],
  ['VU', 'Vanuatu'],
  ['VE', 'Venezuela'],
  ['VN', 'Vietnam', ['Viet Nam', 'Việt Nam']],
  ['VI', 'U.S. Virgin Islands', ['United States Virgin Islands']],
  ['WF', 'Wallis and Futuna'],
  ['EH', 'Western Sahara'],
  ['YE', 'Yemen'],
  ['ZM', 'Zambia'],
  ['ZW', 'Zimbabwe'],
]

/** Builds the flag emoji from a two-letter code: each letter maps to its Unicode regional-indicator symbol. */
function flagEmoji(code: string): string {
  return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
}

/** All countries, sorted by name. */
export const COUNTRIES: Country[] = RAW_COUNTRIES.map(([code, name, aliases = []]) => ({
  code,
  name,
  flag: flagEmoji(code),
  aliases,
})).sort((a, b) => a.name.localeCompare(b.name))

/** Lower-cased, accent-free, punctuation-free form used for every comparison ("Côte d'Ivoire" → "cote divoire"). */
export function normalizeCountryText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’.()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]))
const BY_NAME = new Map<string, Country>()
for (const country of COUNTRIES) {
  for (const label of [country.name, ...country.aliases]) BY_NAME.set(normalizeCountryText(label), country)
}

export function findCountryByCode(code: string | undefined | null): Country | undefined {
  return code ? BY_CODE.get(code.toUpperCase()) : undefined
}

/** Exact (case/accent-insensitive) match on a country's name or one of its aliases. */
export function findCountry(nameOrAlias: string | undefined | null): Country | undefined {
  return nameOrAlias ? BY_NAME.get(normalizeCountryText(nameOrAlias)) : undefined
}

/**
 * The list's spelling for a country: prefers the ISO code (Nominatim's `country_code`), then a name/alias match,
 * and otherwise returns the text unchanged (so a country we don't know still saves as typed).
 */
export function canonicalCountryName(name: string | undefined | null, code?: string | null): string {
  return (findCountryByCode(code) ?? findCountry(name))?.name ?? name?.trim() ?? ''
}

/**
 * Countries matching typed text, best first: name starts with it, then a word in the name starts with it, then an
 * alias starts with it, then the name merely contains it.
 */
export function searchCountries(query: string, limit = 8): Country[] {
  const q = normalizeCountryText(query)
  if (!q) return []
  const ranked: { country: Country; rank: number }[] = []
  for (const country of COUNTRIES) {
    const name = normalizeCountryText(country.name)
    const aliases = country.aliases.map(normalizeCountryText)
    let rank = -1
    if (name.startsWith(q)) rank = 0
    else if (name.split(/[\s-]/).some((word) => word.startsWith(q))) rank = 1
    else if (aliases.some((alias) => alias.startsWith(q))) rank = 2
    else if (name.includes(q)) rank = 3
    if (rank >= 0) ranked.push({ country, rank })
  }
  return ranked
    .sort((a, b) => a.rank - b.rank || a.country.name.localeCompare(b.country.name))
    .slice(0, limit)
    .map(({ country }) => country)
}

/** A small flag PNG from flagcdn.com. `width` must be one of flagcdn's sizes (20, 40, 80, 160, …). */
export function flagImageUrl(code: string, width: 20 | 40 | 80 | 160 = 40): string {
  return `https://flagcdn.com/w${width}/${code.toLowerCase()}.png`
}
