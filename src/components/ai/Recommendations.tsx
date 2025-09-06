'use client';

import { useState, useEffect } from 'react';
import { Wand2 } from 'lucide-react';

import { getRecommendations } from '@/ai/flows/ai-powered-recommendations.flow';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '../ui/badge';

type RecommendationsProps = {
  propertyDescription: string;
  propertyFeatures: string[];
};

export default function Recommendations({
  propertyDescription,
  propertyFeatures,
}: RecommendationsProps) {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        setLoading(true);
        setError(null);
        const result = await getRecommendations({
          propertyDescription,
          propertyFeatures,
        });
        setRecommendations(result.recommendations);
      } catch (e) {
        setError('Failed to fetch recommendations.');
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, [propertyDescription, propertyFeatures]);

  return (
    <Card className="bg-secondary/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="w-6 h-6 text-primary" />
          AI-Powered Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading && (
          <div className="space-y-3">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
          </div>
        )}
        {error && <p className="text-destructive">{error}</p>}
        {!loading && !error && (
          <ul className="space-y-3 list-disc list-inside">
            {recommendations.map((rec, index) => (
              <li key={index} className="text-foreground/90">{rec}</li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
