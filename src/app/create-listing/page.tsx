import ImageGenerator from '@/components/ai/ImageGenerator';

export default function CreateListingPage() {
  return (
    <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Create your listing</h1>
        <p className="text-muted-foreground mt-2 max-w-xl">
          Don't have photos yet? Describe your property and let our AI generate stunning placeholder images for you.
        </p>
      </div>
      <ImageGenerator />
    </div>
  );
}
