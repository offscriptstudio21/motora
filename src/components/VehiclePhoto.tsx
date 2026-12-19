import type { Vehicle } from '../data/vehicles'
import { vehicleName } from '../data/vehicles'
import CarArt, { type CarView } from './CarArt'

interface Props {
  vehicle: Vehicle
  index?: number
  view?: CarView
  tone?: 'light' | 'dark'
  className?: string
  eager?: boolean
}

export const galleryViews: { view: CarView; label: string }[] = [
  { view: 'side', label: 'Exterior' },
  { view: 'wheel', label: 'Wheels & stance' },
  { view: 'cabin', label: 'Interior' },
]

export default function VehiclePhoto({
  vehicle,
  index = 0,
  view,
  tone,
  className,
  eager,
}: Props) {
  const name = vehicleName(vehicle)
  const photo = vehicle.photos[index]

  if (photo) {
    const imageSrc = `${import.meta.env.BASE_URL}${photo.replace(/^\/+/, '')}`

    return (
      <img
        src={imageSrc}
        alt={`${name}, photo ${index + 1}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`${className ?? ''} object-cover`}
      />
    )
  }

  const v = view ?? galleryViews[index]?.view ?? 'side'

  const alt = `${name} in ${vehicle.colorName} — illustrative ${
    v === 'cabin'
      ? 'interior'
      : v === 'wheel'
        ? 'wheel detail'
        : 'side'
  } view`

  return (
    <CarArt
      body={vehicle.body}
      color={vehicle.colorHex}
      view={v}
      tone={tone}
      className={className}
      label={alt}
    />
  )
}

export const galleryCount = (v: Vehicle) =>
  v.photos.length > 0 ? v.photos.length : galleryViews.length
