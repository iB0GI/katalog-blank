import { NativeSelect } from '@/components/ui/native-select'

const DISABILITY_TYPES = [
  'Osoba s invaliditetom',
  'Osoba oštećena vida',
  'Osoba oštećena sluha',
  'Osoba s tjelesnim invaliditetom',
  'Osoba s intelektualnim teškoćama',
  'Dijete s teškoćama u razvoju',
  'Roditelj njegovatelj',
  'Član obitelji osobe s invaliditetom',
]

const LOCATIONS = [
  'Karlovac',
  'Zagreb',
  'Duga Resa',
  'Ozalj',
  'Ogulin',
  'Gornje Stative',
  'Slunj',
  'Vojnić',
]

export function FiltersSelect() {
  return (
    <div className="flex gap-6">
      <div className="flex-1">
        <NativeSelect>
          <option value="">Status osobe</option>
          {DISABILITY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </NativeSelect>
      </div>
      <div className="flex-1">
        <NativeSelect>
          <option value="">Mjesto prebivališta</option>
          {LOCATIONS.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </NativeSelect>
      </div>
    </div>
  )
}
