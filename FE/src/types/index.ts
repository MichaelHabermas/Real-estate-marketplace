export type PropertyType = 'house' | 'apartment' | 'condo' | 'land';

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string; // "City, State"
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: PropertyType;
  imageUrls: string[];
  createdAt: number;
  updatedAt: number;
}

export interface FilterState {
  search: string;
  minPrice: number;
  maxPrice: number;
  type: PropertyType | 'all';
  bedrooms: number | 'all';
  bathrooms: number | 'all';
}

