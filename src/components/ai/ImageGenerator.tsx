'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import { Sparkles, Loader2 } from 'lucide-react';

import { generatePlaceholderImage } from '@/ai/flows/image-generation-for-property-listings.flow';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  description: z.string().min(20, {
    message: 'Description must be at least 20 characters.',
  }).max(500, {
    message: 'Description must not exceed 500 characters.',
  }),
});

export default function ImageGenerator() {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedImage(null);
    try {
      const result = await generatePlaceholderImage({
        description: values.description,
      });
      setGeneratedImage(result.imageDataUri);
    } catch (error) {
      console.error('Image generation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Image Generation Failed',
        description: 'Could not generate an image. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          Create a new Listing Image
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Property Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., A cozy cabin in the woods with a fireplace, surrounded by pine trees under a starry night sky."
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Describe the property and the desired image style. The more detail, the better!
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Image'
              )}
            </Button>
          </form>
        </Form>

        {(isLoading || generatedImage) && (
            <div className="mt-8">
                <h3 className="font-semibold mb-4">Generated Image</h3>
                <div className="aspect-video relative bg-muted rounded-lg flex items-center justify-center">
                {isLoading && <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />}
                {generatedImage && (
                    <Image
                    src={generatedImage}
                    alt="AI-generated property image"
                    fill
                    className="rounded-lg object-cover"
                    />
                )}
                </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
