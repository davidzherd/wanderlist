import { flagImageUrl } from '../data/countries'

interface CountryFlagProps {
  /** ISO 3166-1 alpha-2 code (any case). */
  code: string
  /** Size/shape classes; defaults to a 20×15 (4:3) flag. */
  className?: string
}

/**
 * A small flag image for a country code (see `src/data/countries.ts`). Decorative (`alt=""`) — always render it
 * next to the country's name. An image rather than the flag emoji, which Windows doesn't draw.
 */
export function CountryFlag({ code, className = 'h-[15px] w-5' }: CountryFlagProps) {
  return (
    <img
      src={flagImageUrl(code, 40)}
      srcSet={`${flagImageUrl(code, 80)} 2x`}
      alt=""
      loading="lazy"
      className={`shrink-0 rounded-[2px] object-cover shadow-[0_0_0_1px_rgba(0,0,0,0.08)] ${className}`}
    />
  )
}
