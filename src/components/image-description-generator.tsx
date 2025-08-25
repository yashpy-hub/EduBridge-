"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { generateImageDescriptions } from "@/ai/flows/generate-image-descriptions";
import { useToast } from "@/hooks/use-toast";
import { Upload, Loader2, Wand2 } from "lucide-react";
import { Skeleton } from "./ui/skeleton";

export function ImageDescriptionGenerator() {
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(null);
  const [altText, setAltText] = useState("");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        setPhotoDataUri(dataUri);
        setAltText("");
        setDescription("");
        handleGenerateDescriptions(dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateDescriptions = async (dataUri: string) => {
    setIsLoading(true);
    try {
      const result = await generateImageDescriptions({ photoDataUri: dataUri });
      setAltText(result.altText);
      setDescription(result.description);
    } catch (error) {
      console.error("Error generating descriptions:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "There was an error generating the image descriptions. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Wand2 className="text-primary"/>
            <span>Image Description Generator</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />

        <div className="p-6 border-2 border-dashed rounded-lg text-center bg-background">
          {!photoDataUri && (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Upload className="size-10" />
                <p className="font-body">Click button to upload an image</p>
                <Button onClick={handleUploadClick} disabled={isLoading} className="mt-2">
                  <Upload className="mr-2 size-4" />
                  Select Image
                </Button>
            </div>
          )}

          {photoDataUri && (
             <div className="relative w-full max-w-md mx-auto">
                <Image
                  src={photoDataUri}
                  alt="Uploaded image"
                  width={600}
                  height={400}
                  className="rounded-lg object-contain"
                />
             </div>
          )}
        </div>
        
        {photoDataUri && (
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="alt-text" className="font-headline">Alt Text</Label>
                    {isLoading ? <Skeleton className="h-10 w-full" /> : 
                    <Textarea
                        id="alt-text"
                        value={altText}
                        onChange={(e) => setAltText(e.target.value)}
                        placeholder="AI-generated alt text..."
                        className="font-body"
                        rows={2}
                    />}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description" className="font-headline">Description</Label>
                     {isLoading ? <Skeleton className="h-24 w-full" /> : 
                    <Textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="AI-generated description..."
                        className="font-body"
                        rows={5}
                    />}
                </div>
            </div>
        )}
        
        {photoDataUri && (
            <div className="flex justify-end">
                <Button onClick={handleUploadClick} variant="outline" disabled={isLoading} className="mr-2">
                    <Upload className="mr-2 size-4" />
                    Upload New
                </Button>
                <Button onClick={() => handleGenerateDescriptions(photoDataUri)} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 size-4 animate-spin" /> : <Wand2 className="mr-2 size-4" />}
                    {isLoading ? "Generating..." : "Regenerate"}
                </Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
