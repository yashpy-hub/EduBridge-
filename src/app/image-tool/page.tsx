import { ImageDescriptionGenerator } from "@/components/image-description-generator";

export default function ImageToolPage() {
  return (
    <div className="container py-12 md:py-20 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-headline font-bold text-primary sm:text-5xl md:text-6xl">AI Image Tool</h1>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl font-body">
            Upload an image to automatically generate accessible alt text and a descriptive caption using AI. This tool helps content creators make their visuals inclusive for everyone.
          </p>
        </div>

        <ImageDescriptionGenerator />

      </div>
    </div>
  );
}
