import { useNavigate } from 'react-router-dom';
import { ImageCarousel } from './ImageCarousel';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Bed, Bath, Square, MapPin, Edit, Trash2 } from 'lucide-react';
import type { Property } from '@/types';
import { useState } from 'react';

interface PropertyDetailProps {
  property: Property;
  onDelete: (id: string) => void;
}

export function PropertyDetail({ property, onDelete }: PropertyDetailProps) {
  const navigate = useNavigate();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleDelete = () => {
    onDelete(property.id);
    setShowDeleteDialog(false);
    navigate('/');
  };

  return (
    <>
      <div className="space-y-6">
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{property.location}</span>
              </div>
            </div>
            <Badge variant="secondary" className="text-lg px-3 py-1">
              {property.type}
            </Badge>
          </div>
          <p className="text-4xl font-bold text-primary mb-6">
            ${property.price.toLocaleString()}
          </p>
        </div>

        <ImageCarousel images={property.imageUrls} title={property.title} />

        <Separator />

        <div>
          <h2 className="text-2xl font-semibold mb-4">Property Details</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Bed className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Bedrooms</p>
                <p className="text-lg font-semibold">{property.bedrooms}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Bath className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Bathrooms</p>
                <p className="text-lg font-semibold">{property.bathrooms}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Square className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Square Feet</p>
                <p className="text-lg font-semibold">{property.sqft.toLocaleString()}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Type</p>
              <p className="text-lg font-semibold capitalize">{property.type}</p>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h2 className="text-2xl font-semibold mb-4">Description</h2>
          <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {property.description}
          </p>
        </div>

        <Separator />

        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={() => navigate(`/edit/${property.id}`)} className="w-full sm:w-auto">
            <Edit className="mr-2 h-4 w-4" />
            Edit Listing
          </Button>
          <Button
            variant="destructive"
            onClick={() => setShowDeleteDialog(true)}
            className="w-full sm:w-auto"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Listing
          </Button>
        </div>
      </div>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Property</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete &quot;{property.title}&quot;? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

