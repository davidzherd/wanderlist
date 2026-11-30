import { useId, useState, type KeyboardEvent, type Ref } from 'react'
import { CountryFlag } from './CountryFlag'
import { findCountry, searchCountries } from '../data/countries'

interface CountryInputProps {
  /** Pair with a `<label htmlFor={id}>` outside this component (the suggestion list must not sit inside the label,
   * or its text would become part of the input's accessible name). */
  id: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  name?: string
  inputRef?: Ref<HTMLInputElement>
  className?: string
  placeholder?: string
  invalid?: boolean
}

/**
 * Free-text country field with autocomplete from `src/data/countries.ts`. Suggestions (flag + name) list in flow
 * under the field — like the place-search results — so they're never clipped by a popup's scroll area. Arrow keys
 * move through them, Enter/click picks one, Esc closes. Any text is still accepted; on blur an exact
 * name/alias match ("usa", "Deutschland") is swapped for the list's spelling so countries stay consistent.
 */
export function CountryInput({ id, value, onChange, onBlur, name, inputRef, className = '', placeholder, invalid }: CountryInputProps) {
  const listId = useId()
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const matches = searchCountries(value)
  // Nothing to suggest once the field already holds exactly the one match.
  const isSettled = matches.length === 1 && matches[0].name === value
  const showList = isOpen && matches.length > 0 && !isSettled

  const select = (countryName: string) => {
    onChange(countryName)
    setIsOpen(false)
    setActiveIndex(-1)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIsOpen(true)
      setActiveIndex((i) => (matches.length === 0 ? -1 : (i + 1) % matches.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (matches.length === 0 ? -1 : i <= 0 ? matches.length - 1 : i - 1))
    } else if (e.key === 'Enter' && showList && activeIndex >= 0) {
      // Only swallow Enter when it picks a suggestion — otherwise it submits the form as usual.
      e.preventDefault()
      select(matches[activeIndex].name)
    } else if (e.key === 'Escape' && showList) {
      // Stop here so the surrounding dialog/sheet doesn't also close.
      e.preventDefault()
      e.stopPropagation()
      setIsOpen(false)
      setActiveIndex(-1)
    }
  }

  const handleBlur = () => {
    setIsOpen(false)
    setActiveIndex(-1)
    const exact = findCountry(value)
    if (exact && exact.name !== value) onChange(exact.name)
    onBlur?.()
  }

  return (
    <div>
      <input
        id={id}
        ref={inputRef}
        name={name}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={showList ? listId : undefined}
        aria-activedescendant={showList && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        aria-invalid={invalid || undefined}
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          onChange(e.target.value)
          setIsOpen(true)
          setActiveIndex(-1)
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={className}
      />
      {showList && (
        <ul
          id={listId}
          role="listbox"
          className="mt-1 max-h-48 divide-y divide-black/5 overflow-y-auto rounded-lg border border-black/10 bg-white/70 dark:divide-white/5 dark:border-white/10 dark:bg-black/30"
        >
          {matches.map((country, idx) => (
            <li
              key={country.code}
              id={`${listId}-${idx}`}
              role="option"
              aria-selected={idx === activeIndex}
              // mousedown + preventDefault keeps focus in the input, so blur doesn't close the list before the click.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => select(country.name)}
              onMouseEnter={() => setActiveIndex(idx)}
              className={`flex cursor-pointer items-center gap-2 px-3 py-2 text-sm text-ink dark:text-mist-light ${
                idx === activeIndex ? 'bg-harbor/10 dark:bg-harbor/20' : ''
              }`}
            >
              <CountryFlag code={country.code} />
              <span className="truncate">{country.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
