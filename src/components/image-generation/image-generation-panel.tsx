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
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";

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
  const [prompt, setPrompt] = useState("A quiet corner in a library, a single reader engrossed in a book, warm light filtering through a window");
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
    <Card className="flex flex-col h-full overflow-hidden border-0 shadow-none bg-transparent">
        <CardHeader>
            <CardTitle>Canvas - Image Generation</CardTitle>
            <CardDescription className="text-xs">
                Create stunning visuals from text prompts using AI.
            </CardDescription>
        </CardHeader>
      <CardContent className="space-y-4 flex-grow flex flex-col overflow-hidden">
        <div className="space-y-2">
          <Label htmlFor="prompt-textarea" className="text-sm">Prompt</Label>
          <Textarea
            id="prompt-textarea"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'A majestic lion...'"
            className="text-sm h-20 bg-background/50"
            disabled={isGenerating}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="style-select" className="text-sm">Style</Label>
          <div className="flex gap-2">
            <Select value={style} onValueChange={setStyle} disabled={isGenerating || isSuggesting}>
              <SelectTrigger id="style-select" className="text-sm bg-background/50">
                <SelectValue placeholder="Select a style" />
              </SelectTrigger>
              <SelectContent>
                {stylePresets.map((s) => (
                  <SelectItem key={s} value={s} className="text-sm">{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" onClick={handleSuggestStyle} disabled={isGenerating || isSuggesting || !prompt.trim()}>
              {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin"/> : <Sparkles className="h-4 w-4"/>}
              <span className="sr-only">Suggest Style</span>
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
        <Separator className="my-4"/>
        <div className="space-y-2 flex-grow flex flex-col overflow-hidden">
            <Label className="text-sm">Gallery</Label>
            {isGenerating && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 animate-pulse">
                    <Card className="aspect-square bg-muted flex items-center justify-center">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground"/>
                    </Card>
                </div>
            )}
             <ScrollArea className="flex-grow">
                <ImageGallery images={generatedImages} />
            </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
