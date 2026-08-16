export type Car = {
  id: string
  make: string
  model: string
  year: number
  engine: string
  price: number
  bodyType: string
  location: string
  image: string
  imageAlt: string
}

// The user's own car, used as the reference for all match calculations.
export const myCar = {
  label: 'BMW 525d',
  price: 5000,
  seeking: 'Skuplji SUV',
}

export const carFeed: Car[] = [
  {
    id: '1',
    make: 'Volkswagen',
    model: 'Tiguan',
    year: 2015,
    engine: '2.0 TDI 4Motion',
    price: 6500,
    bodyType: 'SUV',
    location: 'Novi Sad',
    image: '/cars/vw-tiguan.png',
    imageAlt: 'Tamnoplavi Volkswagen Tiguan SUV, prednji ugao',
  },
  {
    id: '2',
    make: 'Mercedes-Benz',
    model: 'ML 350',
    year: 2013,
    engine: '3.0 CDI',
    price: 9800,
    bodyType: 'SUV',
    location: 'Beograd',
    image: '/cars/mercedes-ml.png',
    imageAlt: 'Crni Mercedes-Benz ML SUV noću',
  },
  {
    id: '3',
    make: 'Audi',
    model: 'A4 B8',
    year: 2010,
    engine: '2.0 TDI',
    price: 4500,
    bodyType: 'Limuzina',
    location: 'Niš',
    image: '/cars/audi-a4.png',
    imageAlt: 'Srebrni Audi A4 B8 limuzina, prednji ugao',
  },
  {
    id: '4',
    make: 'Volkswagen',
    model: 'Golf 6',
    year: 2011,
    engine: '1.6 TDI',
    price: 4200,
    bodyType: 'Hečbek',
    location: 'Kragujevac',
    image: '/cars/vw-golf.png',
    imageAlt: 'Beli Volkswagen Golf 6 hečbek, prednji ugao',
  },
]

export function formatEuro(value: number): string {
  return `${value.toLocaleString('de-DE')} €`
}
