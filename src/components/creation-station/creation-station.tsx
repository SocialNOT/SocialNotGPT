"use client";

import { Bot, ImageIcon, Volume2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageGenerationPanel } from "@/components/image-generation/image-generation-panel";
import { CreativeToolPanel } from "@/components/creative-tool/creative-tool-panel";
import { AudioGenerationPanel } from "@/components/audio-generation/audio-generation-panel";

export function CreationStation() {
  return (
    <Tabs defaultValue="canvas" className="flex-grow flex flex-col overflow-hidden h-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="canvas">
          <ImageIcon className="h-4 w-4 mr-2" /> Canvas
        </TabsTrigger>
        <TabsTrigger value="agent">
          <Bot className="h-4 w-4 mr-2" /> Agent
        </TabsTrigger>
        <TabsTrigger value="audio">
          <Volume2 className="h-4 w-4 mr-2" /> Audio
        </TabsTrigger>
      </TabsList>
      <TabsContent value="canvas" className="flex-grow overflow-auto mt-2">
        <ImageGenerationPanel />
      </TabsContent>
      <TabsContent value="agent" className="flex-grow overflow-auto mt-2">
        <CreativeToolPanel />
      </TabsContent>
      <TabsContent value="audio" className="flex-grow overflow-auto mt-2">
        <AudioGenerationPanel />
      </TabsContent>
    </Tabs>
  );
}
