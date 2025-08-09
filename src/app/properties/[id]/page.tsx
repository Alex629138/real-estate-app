import { notFound } from 'next/navigation'
import propertiesData from '@/data/properties.json'
import { Property } from '@/lib/types'
import { Bed, Bath, Ruler, MapPin, Home, ShoppingCart, Eye } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function PropertyPage({
  params,
}: {
  params: { id: string }
}) {
  const property: Property | undefined = propertiesData.find(
    (p) => p.id === params.id
  )

  if (!property) {
    notFound()
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>
        <div className="space-y-5">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold">{property.title}</h1>
            <Badge variant="outline" className="text-lg px-4 py-2">
              ${property.price.toLocaleString()}
            </Badge>
          </div>

          <div className="flex items-center text-gray-600 mt-2">
            <MapPin className="w-5 h-5 mr-1" />
            <span>{property.address}</span>
          </div>

          <div className="flex gap-4 my-6">
            <div className="flex flex-wrap items-center">
              <Bed className="w-5 h-5 mr-1" />
              <span>{property.bedrooms} beds</span>
            </div>
            <div className="flex flex-wrap items-center">
              <Bath className="w-5 h-5 mr-1" />
              <span>{property.bathrooms} baths</span>
            </div>
            <div className="flex flex-wrap items-center">
              <Ruler className="w-5 h-5 mr-1" />
              <span>{property.area} sqft</span>
            </div>
            {property.yearBuilt && (
              <div className="flex flex-wrap items-center">
                <Home className="w-5 h-5 mr-1" />
                <span>Built {property.yearBuilt}</span>
              </div>
            )}
          </div>

          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-gray-700">{property.description}</p>
          </div>

          {property.features && property.features.length > 0 && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2">Features</h2>
              <div className="flex flex-wrap gap-2">
                {property.features.map((feature) => (
                  <Badge
                    key={feature}
                    variant="secondary"
                    className="px-3 py-1 bg-primary/30 text-black"
                  >
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          <div className="flex item-center gap-5">
            <Button><ShoppingCart/>Book Property</Button>
            <Button><Eye/>Book Appointment</Button>
          </div>
        </div>
      </div>
    </main>
  )
}