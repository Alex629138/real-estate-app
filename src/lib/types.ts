export interface Property {
  id: string
  title: string
  price: number
  address: string
  bedrooms: number
  bathrooms: number
  area: number
  image: string
  description?: string
  type?: string
  yearBuilt?: number
  features?: string[]
}