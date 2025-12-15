"use client";

import React, { useState, useTransition } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateImagePromptFromTopic } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

export function CreativeToolPanel() {
  const [topic, setTopic] = useState("");
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    startTransition(async () => {
      try {
        const result = await generateImagePromptFromTopic({ topic });
        setGeneratedPrompt(result.prompt);
      } catch (error) {
        toast({
            variant: "destructive",
            title: "Error Generating Prompt",
            description: "Failed to generate an image prompt. Please try again.",
        });
        console.error(error);
      }
    });
  };

  return (
      <Card className="flex flex-col h-full border-0 shadow-none bg-transparent">
        <CardHeader>
          <CardTitle>Agent - Prompt Generator</CardTitle>
          <CardDescription className="text-xs">
            Create detailed and evocative image prompts from a simple topic.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col flex-grow space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic-input" className="text-sm">Topic or Keywords</Label>
              <Input
                id="topic-input"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., 'a serene forest'"
                disabled={isPending}
                className="text-sm bg-background/50"
              />
            </div>
            <Button type="submit" className="w-full" disabled={isPending || !topic.trim()}>
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Generate Prompt
            </Button>
          </form>

          {generatedPrompt && (
              <div className="space-y-2 flex-grow flex flex-col pt-4">
                <Label className="text-sm">Generated Prompt</Label>
                <Textarea
                readOnly
                value={generatedPrompt}
                className="h-full font-code bg-background/50 text-sm flex-grow"
                />
              </div>
          )}
        </CardContent>
      </Card>
  );
}
