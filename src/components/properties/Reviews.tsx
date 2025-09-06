'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import Image from 'next/image';

import type { Review } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '../ui/progress';

type ReviewsProps = {
  reviews: Review[];
  propertyId: string;
  averageRating: number;
};

const ratingCategories = [
  { name: 'Cleanliness', score: 4.9 },
  { name: 'Accuracy', score: 4.9 },
  { name: 'Check-in', score: 5.0 },
  { name: 'Communication', score: 5.0 },
  { name: 'Location', score: 4.8 },
  { name: 'Value', score: 4.7 },
];

export default function Reviews({ reviews, propertyId, averageRating }: ReviewsProps) {
  const [showAll, setShowAll] = useState(false);
  const displayedReviews = showAll ? reviews : reviews.slice(0, 4);

  return (
    <div className="py-8">
      <h2 className="text-2xl font-semibold flex items-center gap-2">
        <Star className="w-6 h-6 fill-primary text-primary" />
        <span>{averageRating.toFixed(1)} · {reviews.length} reviews</span>
      </h2>

      <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-4">
        {ratingCategories.map(cat => (
          <div key={cat.name} className="flex items-center justify-between">
            <span className="text-base">{cat.name}</span>
            <div className="flex items-center gap-2 w-1/2">
              <Progress value={cat.score * 20} className="h-1" />
              <span className="text-xs font-semibold">{cat.score.toFixed(1)}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 my-8">
        {displayedReviews.map((review) => (
          <div key={review.id} className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={review.avatarUrl} alt={review.author} data-ai-hint="person portrait" />
                <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{review.author}</p>
                <p className="text-sm text-muted-foreground">{review.date}</p>
              </div>
            </div>
            <p className="text-foreground/90 line-clamp-3">{review.text}</p>
          </div>
        ))}
      </div>
      
      {reviews.length > 4 && (
        <Button variant="outline" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show less' : `Show all ${reviews.length} reviews`}
        </Button>
      )}

      <Separator className="my-8" />
      
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Leave a review</h3>
        <form className="space-y-4">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((rating) => (
              <Star key={rating} className="w-6 h-6 text-muted-foreground/50 cursor-pointer hover:text-primary transition-colors" />
            ))}
          </div>
          <Textarea placeholder="Share your experience..." rows={4} />
          <Button>Submit review</Button>
        </form>
      </div>
    </div>
  );
}
