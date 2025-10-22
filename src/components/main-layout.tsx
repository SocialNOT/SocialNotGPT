"use client";

import { ChatPanel } from "./chat/chat-panel";
import { ImageGenerationPanel } from "./image-generation/image-generation-panel";
import { CreativeToolPanel } from "./creative-tool/creative-tool-panel";
import { Logo } from "./icons/logo";
import { Separator } from "./ui/separator";

export function MainLayout() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-center items-center gap-4 py-4 border-b">
        <Logo className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-bold tracking-tighter">
          OpenSourceAI
        </h1>
      </div>
      <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-4 p-4 overflow-hidden">
        <div className="flex flex-col gap-4 overflow-hidden">
            <CreativeToolPanel />
            <Separator />
            <ImageGenerationPanel />
        </div>
        <div className="md:col-span-2 flex flex-col overflow-hidden">
            <ChatPanel />
        </div>
      </div>
    </div>
  );
}
