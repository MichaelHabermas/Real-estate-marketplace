import { useState, useMemo } from 'react';
import { usePropertyContext } from '@/hooks/usePropertyContext';
import { SearchFilters } from '@/components/SearchFilters';
import { PropertyGrid } from '@/components/PropertyGrid';
import type { FilterState } from '@/types';

const defaultFilters: FilterState = {
  search: '',
  minPrice: 0,
  maxPrice: 5000000,
  type: 'all',
  bedrooms: 'all',
  bathrooms: 'all',
};

export function Home() {
  const { properties, getFilteredProperties } = usePropertyContext();
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  // Calculate max price from all properties
  const maxPrice = useMemo(() => {
    if (properties.length === 0) return 5000000;
    return Math.max(...properties.map((p) => p.price), 5000000);
  }, [properties]);

  // Update maxPrice in filters if it's less than the calculated max
  const adjustedFilters = useMemo(() => {
    if (filters.maxPrice > maxPrice) {
      return { ...filters, maxPrice };
    }
    return filters;
  }, [filters, maxPrice]);

  const filteredProperties = useMemo(
    () => getFilteredProperties(adjustedFilters),
    [getFilteredProperties, adjustedFilters]
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Property Listings</h1>
        <p className="text-muted-foreground">
          {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'}{' '}
          found
        </p>
      </div>

      <SearchFilters
        filters={adjustedFilters}
        onFiltersChange={setFilters}
        maxPrice={maxPrice}
      />

      <PropertyGrid properties={filteredProperties} />
    </div>
  );
}
