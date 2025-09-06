import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';

import type { Property } from '@/lib/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/property/${property.id}`} className="group">
      <div className="flex flex-col space-y-2">
        <Carousel className="w-full">
          <CarouselContent>
            {property.images.map((img, index) => (
              <CarouselItem key={index}>
                <div className="aspect-[4/3.5] relative overflow-hidden rounded-xl">
                  <Image
                    src={img}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    data-ai-hint={`${property.type.toLowerCase()}`}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-3 opacity-80 hover:opacity-100 hidden group-hover:flex" />
          <CarouselNext className="absolute right-3 opacity-80 hover:opacity-100 hidden group-hover:flex" />
        </Carousel>

        <div>
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-base truncate pr-2">
              {property.location}
            </h3>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-foreground" />
              <span className="text-sm">{property.rating.toFixed(1)}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{property.type}</p>
          <p className="text-sm text-muted-foreground">Hosted by {property.host.name}</p>
          <p className="mt-1">
            <span className="font-semibold">${property.pricePerNight}</span>
            <span className="text-sm"> night</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
