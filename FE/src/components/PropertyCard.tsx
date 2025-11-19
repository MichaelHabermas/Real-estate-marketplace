import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bed, Bath, Square } from 'lucide-react';
import type { Property } from '@/types';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const imageUrl = property.imageUrls[0] || 'https://via.placeholder.com/400x300?text=No+Image';

  return (
    <Link to={`/listing/${property.id}`} className="block h-full">
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
        <div className="relative aspect-video overflow-hidden rounded-t-lg">
          <img
            src={imageUrl}
            alt={property.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=No+Image';
            }}
          />
          <Badge className="absolute top-2 right-2" variant="secondary">
            {property.type}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="text-lg font-semibold mb-2 line-clamp-2">{property.title}</h3>
          <p className="text-2xl font-bold text-primary mb-2">
            ${property.price.toLocaleString()}
          </p>
          <p className="text-sm text-muted-foreground mb-3">{property.location}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Square className="h-4 w-4" />
              <span>{property.sqft.toLocaleString()} sqft</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-0 pb-4 px-4">
          <p className="text-sm text-muted-foreground line-clamp-2">{property.description}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}

