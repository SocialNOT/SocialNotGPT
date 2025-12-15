"use client";

import React, { useState, useTransition } from "react";
import { Volume2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { generateAudio } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

const voicePresets = [
    { id: "Algenib", name: "Algenib (Female)" },
    { id: "Achernar", name: "Achernar (Male)" },
    { id: "Enif", name: "Enif (Female)" },
    { id: "Canopus", name: "Canopus (Male)" },
];

export function AudioGenerationPanel() {
  const [text, setText] = useState("Sometimes, the most social thing you can do is to be alone with your own thoughts.");
  const [voice, setVoice] = useState(voicePresets[0].id);
  const [generatedAudio, setGeneratedAudio] = useState<string | null>(null);
  const [isGenerating, startGenerationTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!text.trim()) return;
    
    startGenerationTransition(async () => {
        setGeneratedAudio(null);
      try {
        const result = await generateAudio({ text, voice });
        setGeneratedAudio(result.audioUrl);
      } catch (error) {
        toast({
            variant: "destructive",
            title: "Error Generating Audio",
            description: "Failed to generate audio. Please try again.",
        });
        console.error(error);
      }
    });
  };

  return (
    <Card className="flex flex-col h-full border-0 shadow-none bg-transparent">
      <CardHeader>
        <CardTitle>Audio Generation</CardTitle>
        <CardDescription className="text-xs">Convert text into high-quality speech with different voices.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow space-y-4">
        <div className="space-y-2">
          <Label htmlFor="text-input" className="text-sm">Text</Label>
          <Textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to convert to speech..."
            className="text-sm h-32"
            disabled={isGenerating}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="voice-select" className="text-sm">Voice</Label>
          <Select value={voice} onValueChange={setVoice} disabled={isGenerating}>
            <SelectTrigger id="voice-select" className="text-sm">
              <SelectValue placeholder="Select a voice" />
            </SelectTrigger>
            <SelectContent>
              {voicePresets.map((v) => (
                <SelectItem key={v.id} value={v.id} className="text-sm">{v.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleGenerate} className="w-full" disabled={isGenerating || !text.trim()}>
          {isGenerating ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Volume2 className="mr-2 h-4 w-4" />
          )}
          Generate Audio
        </Button>
        
        {(isGenerating || generatedAudio) && (
            <div className="pt-4 flex-grow flex flex-col items-center justify-center space-y-4">
                {isGenerating && <Loader2 className="h-8 w-8 animate-spin text-primary" />}
                {generatedAudio && (
                    <audio controls src={generatedAudio} className="w-full">
                        Your browser does not support the audio element.
                    </audio>
                )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
