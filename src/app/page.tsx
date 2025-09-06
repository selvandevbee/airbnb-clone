'use client';

import { properties } from '@/lib/data';
import PropertyCard from '@/components/properties/PropertyCard';
import PropertyMap from '@/components/properties/PropertyMap';
import { APIProvider } from '@vis.gl/react-google-maps';

export default function Home() {
  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-destructive">
          Google Maps API key is missing. Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY environment variable.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] xl:grid-cols-[minmax(0,1fr)_40rem] lg:h-[calc(100vh-81px)]">
      <div className="overflow-y-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </div>
      <div className="hidden lg:block lg:h-[calc(100vh-81px)] sticky top-[81px]">
        <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
          <PropertyMap properties={properties} />
        </APIProvider>
      </div>
    </div>
  );
}
