'use client';

import { useSelector } from 'react-redux';
import PropertyCard from '@/components/properties/PropertyCard';
import Image from 'next/image';
import type { RootState } from '@/lib/redux/store';


export default function Home() {
  const properties = useSelector((state: RootState) => state.properties.properties);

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
      <div className="hidden lg:block lg:h-[calc(100vh-81px)] sticky top-[81px] relative">
        <Image 
          src="https://picsum.photos/seed/map-placeholder/800/1200" 
          alt="Map placeholder"
          fill
          className="object-cover"
          data-ai-hint="world map"
        />
        <div className="absolute inset-0 bg-background/20 flex items-center justify-center">
            <div className="bg-background/80 p-4 rounded-lg text-center">
                <h3 className="font-bold">Map View Unavailable</h3>
                <p className="text-sm text-muted-foreground">Map functionality will be available soon.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
