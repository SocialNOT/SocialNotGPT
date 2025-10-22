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
    <div className="w-full max-w-3xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold">Creative Control</h2>
        <p className="text-muted-foreground mt-2">
          Generate detailed image prompts from a simple topic or keyword.
        </p>
      </div>

      <Card className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
        <CardHeader>
          <CardTitle>Prompt Generator</CardTitle>
          <CardDescription>Enter a topic and let AI craft the perfect prompt for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic-input">Topic or Keywords</Label>
              <Input
                id="topic-input"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., 'a serene forest at dawn'"
                disabled={isPending}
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
        </CardContent>
      </Card>

      {generatedPrompt && (
        <Card className="animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle>Generated Prompt</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              readOnly
              value={generatedPrompt}
              className="h-48 font-code bg-secondary"
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
