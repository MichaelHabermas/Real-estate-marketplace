import { useNavigate } from 'react-router-dom';
import { usePropertyContext } from '@/hooks/usePropertyContext';
import { PropertyForm } from '@/components/PropertyForm';
import type { PropertyFormData } from '@/lib/schemas';

export function CreateListing() {
  const navigate = useNavigate();
  const { addProperty } = usePropertyContext();

  const handleSubmit = (data: PropertyFormData) => {
    addProperty(data);
    navigate('/');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create New Listing</h1>
      <PropertyForm onSubmit={handleSubmit} onCancel={() => navigate('/')} />
    </div>
  );
}
