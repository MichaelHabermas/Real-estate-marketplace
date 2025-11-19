import { useParams, useNavigate } from 'react-router-dom';
import { usePropertyContext } from '@/hooks/usePropertyContext';
import { PropertyDetail } from '@/components/PropertyDetail';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPropertyById, deleteProperty } = usePropertyContext();

  if (!id) {
    return (
      <div>
        <p>Invalid property ID</p>
        <Button onClick={() => navigate('/')} className="mt-4">
          Back to Home
        </Button>
      </div>
    );
  }

  const property = getPropertyById(id);

  if (!property) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground mb-4">Property not found</p>
        <Button onClick={() => navigate('/')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div>
      <Button variant="ghost" onClick={() => navigate('/')} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Listings
      </Button>
      <PropertyDetail property={property} onDelete={deleteProperty} />
    </div>
  );
}
