import PropertyCard from '@/components/PropertyCard'
import FilterSection from '@/components/FilterSection'
import propertiesData from '@/data/properties.json'
import { Property } from '@/lib/types'

export default function Home() {
  const properties: Property[] = propertiesData

  return (
    <main className="container mx-auto">
      <section className="flex justify-center items-center flex-col mb-12 w-full h-100 bg-[url('https://images.unsplash.com/photo-1605276373954-0c4a0dac5b12?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG91c2UlMjBmb3IlMjBzYWxlfGVufDB8fDB8fHww')] bg-cover bg-center">
        <h1 className="text-5xl text-outline-black font-bold mb-4">Find Your Dream Home</h1>
        <p className="text-lg text-white">
          Browse our selection of premium properties
        </p>
      </section>


      <section className="mt-8 px-4">
        <FilterSection />
        <h2 className="text-2xl font-semibold mb-6">Featured Properties</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </main>
  )
}