'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, Wifi, Utensils, Tv, ParkingSquare, Heater, Share2 } from 'lucide-react';
import { useSelector } from 'react-redux';

import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Reviews from '@/components/properties/Reviews';
import Recommendations from '@/components/ai/Recommendations';
import type { RootState } from '@/lib/redux/store';

const amenityIcons: { [key: string]: React.ReactNode } = {
  'Wifi': <Wifi className="w-5 h-5" />,
  'Kitchen': <Utensils className="w-5 h-5" />,
  'Air conditioning': <Heater className="w-5 h-5" />,
  'TV': <Tv className="w-5 h-5" />,
  'Free parking': <ParkingSquare className="w-5 h-5" />,
};

export default function PropertyPage({ params }: { params: { id: string } }) {
  const property = useSelector((state: RootState) => 
    state.properties.properties.find((p) => p.id === params.id)
  );

  if (!property) {
    notFound();
  }

  const { title, location, rating, reviews, host, guests, bedrooms, beds, baths, description, images, pricePerNight, amenities } = property;
  
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-4">
        <h1 className="text-3xl font-bold">{title}</h1>
        <div className="flex items-center gap-4 text-sm mt-2">
            <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-semibold">{rating.toFixed(1)}</span>
                <span className="text-muted-foreground hover:underline cursor-pointer">({reviews.length} reviews)</span>
            </div>
            <span className="text-muted-foreground">·</span>
            <span className="font-semibold text-muted-foreground hover:underline cursor-pointer">{location}</span>
            <div className="ml-auto">
                <Button variant="ghost" size="icon">
                    <Share2 className="w-5 h-5"/>
                    <span className="ml-2 hidden sm:inline">Share</span>
                </Button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-[50vh] mb-8">
        <div className="relative h-full">
            <Image src={images[0]} alt={title} fill className="object-cover rounded-l-xl" data-ai-hint="apartment exterior" />
        </div>
        <div className="hidden md:grid grid-cols-2 gap-2">
            {images.slice(1, 5).map((img, i) => (
                <div key={i} className="relative">
                    <Image src={img} alt={`${title} ${i+2}`} fill className={`object-cover ${i === 1 ? 'rounded-tr-xl' : ''} ${i === 3 ? 'rounded-br-xl' : ''}`} data-ai-hint="apartment interior" />
                </div>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="pb-8 border-b">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-semibold">{property.type} hosted by {host.name}</h2>
                    <p className="text-muted-foreground">{guests} guests · {bedrooms} bedroom · {beds} bed · {baths} bath</p>
                </div>
                <Avatar className="h-14 w-14">
                    <AvatarImage src={host.avatarUrl} alt={host.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{host.name.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
          </div>

          <Separator className="my-8" />
          
          <div>
            <h3 className="text-xl font-semibold mb-4">About this place</h3>
            <p className="text-foreground/90">{description}</p>
          </div>

          <Separator className="my-8" />
          
          <div>
            <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
            <div className="grid grid-cols-2 gap-4">
                {amenities.map(amenity => (
                    <div key={amenity} className="flex items-center gap-3">
                        {amenityIcons[amenity] || <Star className="w-5 h-5"/>}
                        <span>{amenity}</span>
                    </div>
                ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-1">
          <Card className="sticky top-24 shadow-lg p-6">
            <CardContent className="p-0">
                <p className="text-2xl font-semibold mb-4">
                    ${pricePerNight} <span className="text-base font-normal">night</span>
                </p>
                <div className="grid grid-cols-2 gap-px border rounded-lg">
                    <div className="p-3">
                        <label className="text-xs font-bold">CHECK-IN</label>
                        <p>6/1/2024</p>
                    </div>
                    <div className="p-3 border-l">
                        <label className="text-xs font-bold">CHECKOUT</label>
                        <p>6/8/2024</p>
                    </div>
                    <div className="p-3 col-span-2 border-t">
                        <label className="text-xs font-bold">GUESTS</label>
                        <p>1 guest</p>
                    </div>
                </div>
                <Button className="w-full mt-4 h-12 text-lg">Reserve</Button>
                <p className="text-center text-sm text-muted-foreground mt-2">You won't be charged yet</p>
                <div className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span>${pricePerNight} x 7 nights</span>
                        <span>${pricePerNight * 7}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Cleaning fee</span>
                        <span>$75</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Airbnb service fee</span>
                        <span>$150</span>
                    </div>
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span>${pricePerNight * 7 + 75 + 150}</span>
                </div>
            </CardContent>
          </Card>
        </aside>
      </div>
      
      <Separator className="my-8 lg:my-12" />
      
      {reviews.length > 0 && <Reviews reviews={reviews} propertyId={property.id} averageRating={rating} />}
      
      <Separator className="my-8 lg:my-12" />
      
      <Recommendations propertyDescription={description} propertyFeatures={amenities} />
    </div>
  );
}
