import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Property, FilterState } from '@/types';

interface PropertyContextType {
  properties: Property[];
  addProperty: (property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  getPropertyById: (id: string) => Property | undefined;
  getFilteredProperties: (filters: FilterState) => Property[];
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

const STORAGE_KEY = 'real-estate-properties';

// Sample data seed
const sampleProperties: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: 'Modern Downtown Apartment',
    description: 'Beautiful 2-bedroom apartment in the heart of downtown with stunning city views.',
    price: 350000,
    location: 'New York, NY',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    type: 'apartment',
    imageUrls: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
  },
  {
    title: 'Luxury Family Home',
    description: 'Spacious 4-bedroom home with large backyard and modern amenities.',
    price: 750000,
    location: 'Los Angeles, CA',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    type: 'house',
    imageUrls: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800'],
  },
  {
    title: 'Cozy Condo',
    description: 'Charming 1-bedroom condo in a quiet neighborhood, perfect for first-time buyers.',
    price: 220000,
    location: 'Austin, TX',
    bedrooms: 1,
    bathrooms: 1,
    sqft: 850,
    type: 'condo',
    imageUrls: ['https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'],
  },
  {
    title: 'Waterfront Estate',
    description: 'Stunning 5-bedroom waterfront property with private dock and panoramic views.',
    price: 1200000,
    location: 'Miami, FL',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4200,
    type: 'house',
    imageUrls: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'],
  },
  {
    title: 'Urban Loft',
    description: 'Stylish loft apartment with high ceilings and industrial design elements.',
    price: 425000,
    location: 'Chicago, IL',
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1500,
    type: 'apartment',
    imageUrls: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
  },
  {
    title: 'Mountain View Land',
    description: 'Prime 2-acre lot with mountain views, perfect for building your dream home.',
    price: 180000,
    location: 'Denver, CO',
    bedrooms: 0,
    bathrooms: 0,
    sqft: 87120,
    type: 'land',
    imageUrls: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'],
  },
  {
    title: 'Suburban Family Home',
    description: 'Well-maintained 3-bedroom home in excellent school district.',
    price: 485000,
    location: 'Seattle, WA',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2100,
    type: 'house',
    imageUrls: ['https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800'],
  },
  {
    title: 'Downtown Penthouse',
    description: 'Luxurious 3-bedroom penthouse with rooftop terrace and city skyline views.',
    price: 950000,
    location: 'San Francisco, CA',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2400,
    type: 'condo',
    imageUrls: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'],
  },
  {
    title: 'Beachside Bungalow',
    description: 'Charming 2-bedroom beachside bungalow just steps from the ocean.',
    price: 650000,
    location: 'San Diego, CA',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1400,
    type: 'house',
    imageUrls: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
  },
  {
    title: 'Historic Brownstone',
    description: 'Beautifully restored 4-bedroom brownstone with original architectural details.',
    price: 850000,
    location: 'Boston, MA',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    type: 'house',
    imageUrls: ['https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800'],
  },
];

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function loadFromStorage(): Property[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading from localStorage:', error);
  }
  return [];
}

function saveToStorage(properties: Property[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

function seedInitialData(): Property[] {
  const now = Date.now();
  return sampleProperties.map((prop) => ({
    ...prop,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  }));
}

export function PropertyProvider({ children }: { children: ReactNode }) {
  const [properties, setProperties] = useState<Property[]>(() => {
    const loaded = loadFromStorage();
    if (loaded.length === 0) {
      const seeded = seedInitialData();
      saveToStorage(seeded);
      return seeded;
    }
    return loaded;
  });

  // Save to localStorage whenever properties change
  useEffect(() => {
    saveToStorage(properties);
  }, [properties]);

  const addProperty = (property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = Date.now();
    const newProperty: Property = {
      ...property,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    setProperties((prev) => [...prev, newProperty]);
  };

  const updateProperty = (id: string, updates: Partial<Property>) => {
    setProperties((prev) =>
      prev.map((prop) =>
        prop.id === id ? { ...prop, ...updates, updatedAt: Date.now() } : prop
      )
    );
  };

  const deleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((prop) => prop.id !== id));
  };

  const getPropertyById = (id: string): Property | undefined => {
    return properties.find((prop) => prop.id === id);
  };

  const getFilteredProperties = (filters: FilterState): Property[] => {
    return properties.filter((prop) => {
      // Text search (title or location)
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          prop.title.toLowerCase().includes(searchLower) ||
          prop.location.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Price range
      if (prop.price < filters.minPrice || prop.price > filters.maxPrice) {
        return false;
      }

      // Type filter
      if (filters.type !== 'all' && prop.type !== filters.type) {
        return false;
      }

      // Bedrooms filter
      if (filters.bedrooms !== 'all' && prop.bedrooms !== filters.bedrooms) {
        return false;
      }

      // Bathrooms filter
      if (filters.bathrooms !== 'all' && prop.bathrooms !== filters.bathrooms) {
        return false;
      }

      return true;
    });
  };

  return (
    <PropertyContext.Provider
      value={{
        properties,
        addProperty,
        updateProperty,
        deleteProperty,
        getPropertyById,
        getFilteredProperties,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
}

export function usePropertyContext() {
  const context = useContext(PropertyContext);
  if (context === undefined) {
    throw new Error('usePropertyContext must be used within a PropertyProvider');
  }
  return context;
}

