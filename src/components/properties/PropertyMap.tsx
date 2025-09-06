'use client';

import { Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import type { Property } from '@/lib/types';
import { Bed } from 'lucide-react';

type PropertyMapProps = {
  properties: Property[];
};

export default function PropertyMap({ properties }: PropertyMapProps) {
  const center = properties.length > 0 ? properties[0].coordinates : { lat: 40.7128, lng: -74.0060 };
  
  return (
    <div className="w-full h-full">
      <Map
        defaultCenter={center}
        defaultZoom={10}
        mapId="airbnb-clone-map"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        {properties.map((property) => (
          <AdvancedMarker
            key={property.id}
            position={property.coordinates}
            title={property.title}
          >
            <div className="px-3 py-1 bg-background rounded-full shadow-md border font-semibold flex items-center justify-center hover:scale-110 hover:z-10 transition-transform">
              ${property.pricePerNight}
            </div>
          </AdvancedMarker>
        ))}
      </Map>
    </div>
  );
}
