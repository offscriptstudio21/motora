export type Fuel = 'Petrol' | 'Diesel' | 'Electric' | 'CNG'
export type Transmission = 'Manual' | 'Automatic'
export type BodyType = 'Hatchback' | 'Sedan' | 'SUV' | 'MUV'
export type Brand =
  | 'Hyundai'
  | 'Maruti Suzuki'
  | 'Honda'
  | 'Tata'
  | 'Kia'
  | 'Toyota'
  | 'Mahindra'
  | 'Volkswagen'

export interface Vehicle {
  id: string
  make: Brand
  model: string
  variant: string
  year: number
  km: number
  fuel: Fuel
  transmission: Transmission
  owner: string
  price: number
  body: BodyType
  colorName: string
  colorHex: string
  engine: string
  seats: number
  description: string
  highlights: string[]
  isNew?: boolean
  /**
   * Real photographs. Drop files into /public/cars and list them here, e.g.
   * ['/cars/creta-front.jpg', '/cars/creta-interior.jpg'].
   * While empty, MOTORA renders its built-in illustrative vehicle views.
   */
  photos: string[]
}

/** ALL DATA BELOW IS FICTIONAL DEMONSTRATION DATA. */
export const vehicles: Vehicle[] = [
  {
    id: 'hyundai-creta-sx-2022',
    make: 'Hyundai',
    model: 'Creta',
    variant: 'SX',
    year: 2022,
    km: 28000,
    fuel: 'Petrol',
    transmission: 'Manual',
    owner: 'First Owner',
    price: 1050000,
    body: 'SUV',
    colorName: 'Titan Grey',
    colorHex: '#8D9297',
    engine: '1.5 L petrol',
    seats: 5,
    description:
      'A well-proportioned compact SUV with a commanding seating position, a comfortable ride and the everyday practicality families look for.',
    highlights: ['Touchscreen infotainment', 'Rear parking camera', 'Cruise control', 'Alloy wheels'],
    isNew: true,
    photos: ['/cars/creta-2022.jpg'],
  },
  {
    id: 'maruti-suzuki-swift-vxi-2021',
    make: 'Maruti Suzuki',
    model: 'Swift',
    variant: 'VXI',
    year: 2021,
    km: 35000,
    fuel: 'Petrol',
    transmission: 'Manual',
    owner: 'First Owner',
    price: 520000,
    body: 'Hatchback',
    colorName: 'Solid Fire Red',
    colorHex: '#C8312B',
    engine: '1.2 L petrol',
    seats: 5,
    description:
      'A light, nimble hatchback that is easy to park in the city and inexpensive to run — a sensible first or second car.',
    highlights: ['Compact city footprint', 'Touchscreen audio', 'Power windows', 'Dual airbags'],
    photos: ['/cars/swift-red.jpg'],
  },
  {
    id: 'honda-city-vx-2020',
    make: 'Honda',
    model: 'City',
    variant: 'VX',
    year: 2020,
    km: 42000,
    fuel: 'Petrol',
    transmission: 'Automatic',
    owner: 'Second Owner',
    price: 810000,
    body: 'Sedan',
    colorName: 'Radiant Red',
    colorHex: '#9E1B24',
    engine: '1.5 L petrol',
    seats: 5,
    description:
      'A refined sedan with generous rear legroom and a smooth automatic gearbox, suited to long commutes and weekend drives.',
    highlights: ['Automatic transmission', 'Sunroof', 'Rear AC vents', 'Push-button start'],
    photos: ['/cars/honda-city-2020.jpg'],
  },
  {
    id: 'tata-nexon-xz-plus-2023',
    make: 'Tata',
    model: 'Nexon',
    variant: 'XZ+',
    year: 2023,
    km: 19000,
    fuel: 'Diesel',
    transmission: 'Manual',
    owner: 'First Owner',
    price: 940000,
    body: 'SUV',
    colorName: 'Royale Blue',
    colorHex: '#18243E',
    engine: '1.5 L diesel',
    seats: 5,
    description:
      'A solid, high-riding compact SUV with low running costs on the diesel engine and a recent registration year.',
    highlights: ['Diesel efficiency', 'Touchscreen infotainment', 'Projector headlamps', 'Alloy wheels'],
    isNew: true,
    photos: ['/cars/tata-nexon-front.jpg', '/cars/tata-nexon-rear.jpg'],
  },
  {
    id: 'kia-seltos-htk-2022',
    make: 'Kia',
    model: 'Seltos',
    variant: 'HTK',
    year: 2022,
    km: 24000,
    fuel: 'Petrol',
    transmission: 'Manual',
    owner: 'First Owner',
    price: 1120000,
    body: 'SUV',
    colorName: 'Gravity Grey',
    colorHex: '#3E4247',
    engine: '1.5 L petrol',
    seats: 5,
    description:
      'A sharp-looking SUV with a well-equipped cabin and a balanced drive, offering plenty of features for the price.',
    highlights: ['Touchscreen infotainment', 'LED daytime lights', 'Rear AC vents', 'Steering controls'],
    photos: ['/cars/kia-seltos-xline.jpg'],
  },
  {
    id: 'toyota-innova-crysta-2021',
    make: 'Toyota',
    model: 'Innova Crysta',
    variant: 'Diesel',
    year: 2021,
    km: 48000,
    fuel: 'Diesel',
    transmission: 'Manual',
    owner: 'First Owner',
    price: 1750000,
    body: 'MUV',
    colorName: 'Silver',
    colorHex: '#AEB2B7',
    engine: '2.4 L diesel',
    seats: 7,
    description:
      'The go-to family people-mover: seven seats, a spacious cabin and a diesel engine built for long distances.',
    highlights: ['Seven-seat layout', 'Roomy third row', 'Rear AC vents', 'Diesel engine'],
    photos: ['/cars/innova-crysta.jpg'],
  },
]

export const brandList: Brand[] = [
  'Maruti Suzuki',
  'Hyundai',
  'Tata',
  'Honda',
  'Toyota',
  'Kia',
  'Mahindra',
  'Volkswagen',
]

export const brandDisplayName: Record<Brand, string> = {
  'Maruti Suzuki': 'Maruti Suzuki',
  Hyundai: 'Hyundai',
  Tata: 'Tata Motors',
  Honda: 'Honda',
  Toyota: 'Toyota',
  Kia: 'Kia',
  Mahindra: 'Mahindra',
  Volkswagen: 'Volkswagen',
}

export const vehicleName = (v: Vehicle) => `${v.make} ${v.model} ${v.variant}`
