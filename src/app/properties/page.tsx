import PropertyCard from '@/components/PropertyCard'
import FilterSection from '@/components/FilterSection'
import propertiesData from '@/data/properties.json'
import { Property } from '@/lib/types'

export default function PropertiesPage() {
  const properties: Property[] = propertiesData

  return (
    <main className="container mx-auto">
      <section className="flex justify-center items-center bg-cover bg-center flex-col mb-12 w-full h-100 bg-[url('https://images.pexels.com/photos/164522/pexels-photo-164522.jpeg?cs=srgb&dl=pexels-pixabay-164522.jpg&fm=jpg')]">
        <h1 className="text-5xl text-outline-black font-bold mb-4">All Properties</h1>
        <p className="text-lg text-white">
          Browse our selection of premium properties
        </p>
      </section>

      <section className='px-4'>
        <FilterSection />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </main>
  )
}