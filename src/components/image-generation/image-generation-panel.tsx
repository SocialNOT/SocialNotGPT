"use client";

import React, { useState, useTransition } from "react";
import { Wand2, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { generateImage, suggestImageStyle } from "@/lib/actions";
import { ImageGallery, type GeneratedImage } from "./image-gallery";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const stylePresets = [
  "Photorealistic",
  "Anime",
  "Cyberpunk",
  "Fantasy Art",
  "Minimalist",
  "Vintage",
  "3D Render"
];

export function ImageGenerationPanel() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState(stylePresets[0]);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>(PlaceHolderImages.map(p => ({
      id: p.id,
      url: p.imageUrl,
      prompt: p.description
  })));
  const [isGenerating, startGenerationTransition] = useTransition();
  const [isSuggesting, startSuggestionTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    const fullPrompt = `${prompt}, in the style of ${style}`;

    startGenerationTransition(async () => {
      try {
        const result = await generateImage({ description: fullPrompt });
        const newImage: GeneratedImage = {
          id: new Date().toISOString(),
          url: result.imageUrl,
          prompt: fullPrompt,
        };
        setGeneratedImages((prev) => [newImage, ...prev]);
      } catch (error) {
        toast({
            variant: "destructive",
            title: "Error Generating Image",
            description: "Failed to generate an image. Please try again.",
        });
        console.error(error);
      }
    });
  };

  const handleSuggestStyle = () => {
    if (!prompt.trim()) return;

    startSuggestionTransition(async () => {
        try {
            const result = await suggestImageStyle({ imagePrompt: prompt });
            // This is a simple implementation. A more robust one would add it to the list if not present.
            if (!stylePresets.includes(result.suggestedStyle)) {
                stylePresets.unshift(result.suggestedStyle);
            }
            setStyle(result.suggestedStyle);
            toast({
                title: "Style Suggested!",
                description: `We've selected '${result.suggestedStyle}' for you.`,
            });
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error Suggesting Style",
                description: "Could not suggest a style. Please try again.",
            });
            console.error(error);
        }
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold">Image Generation</h2>
        <p className="text-muted-foreground mt-2">
          Turn your ideas into stunning visuals with the power of AI.
        </p>
      </div>

      <Card className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
        <CardHeader>
          <CardTitle>Image Prompt</CardTitle>
          <CardDescription>Describe the image you want to create.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="prompt-textarea">Prompt</Label>
            <Textarea
              id="prompt-textarea"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'A majestic lion wearing a crown, sitting on a throne in a futuristic city'"
              className="min-h-[100px]"
              disabled={isGenerating}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="style-select">Style</Label>
            <div className="flex gap-2">
              <Select value={style} onValueChange={setStyle} disabled={isGenerating || isSuggesting}>
                <SelectTrigger id="style-select">
                  <SelectValue placeholder="Select a style" />
                </SelectTrigger>
                <SelectContent>
                  {stylePresets.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={handleSuggestStyle} disabled={isGenerating || isSuggesting || !prompt.trim()}>
                {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin"/> : <Sparkles className="h-4 w-4"/>}
                <span className="ml-2 hidden sm:inline">Suggest</span>
              </Button>
            </div>
          </div>
          <Button onClick={handleGenerate} className="w-full" disabled={isGenerating || !prompt.trim()}>
            {isGenerating ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Generate
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-headline font-semibold">Gallery</h3>
        {isGenerating && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <Card className="aspect-square bg-muted flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground"/>
                </Card>
            </div>
        )}
        <ImageGallery images={generatedImages} />
      </div>
    </div>
  );
}
