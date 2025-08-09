import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bed, Bath, Ruler, MapPin } from 'lucide-react'
import Link from 'next/link'
import { Property } from '@/lib/types'

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/properties/${property.id}`}>
      <Card className="h-full flex flex-col">
        <CardHeader className="p-0 relative">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-50 object-cover"
          />
          <Badge className="absolute top-2 left-2 bg-primary/90">
            {property.type}
          </Badge>
        </CardHeader>
        <CardContent className="px-4 flex-grow">
          <h3 className="font-semibold text-lg">{property.title}</h3>
          <p className="flex items-center text-sm text-gray-600 mt-1">
            <MapPin className="w-4 h-4 mr-1" />
            {property.address}
          </p>
          <p className="mt-2 text-gray-700 line-clamp-2">
            {property.description}
          </p>
        </CardContent>
        <CardFooter className="border-t flex justify-between text-sm text-gray-500">
          <span className="flex items-center">
            <Bed className="w-4 h-4 mr-1" /> {property.bedrooms}
          </span>
          <span className="flex items-center">
            <Bath className="w-4 h-4 mr-1" /> {property.bathrooms}
          </span>
          <span className="flex items-center">
            <Ruler className="w-4 h-4 mr-1" /> {property.area} sqft
          </span>
        </CardFooter>
      </Card>
    </Link>
  )
}