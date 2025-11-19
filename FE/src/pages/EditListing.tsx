import { useParams, useNavigate } from 'react-router-dom';
import { usePropertyContext } from '@/hooks/usePropertyContext';
import { PropertyForm } from '@/components/PropertyForm';
import type { PropertyFormData } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export function EditListing() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPropertyById, updateProperty } = usePropertyContext();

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

  const handleSubmit = (data: PropertyFormData) => {
    updateProperty(id, data);
    navigate(`/listing/${id}`);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Button variant="ghost" onClick={() => navigate(`/listing/${id}`)} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Property
      </Button>
      <h1 className="text-3xl font-bold mb-6">Edit Listing</h1>
      <PropertyForm property={property} onSubmit={handleSubmit} onCancel={() => navigate(`/listing/${id}`)} />
    </div>
  );
}
