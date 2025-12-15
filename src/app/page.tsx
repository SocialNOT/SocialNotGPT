"use client";

import { AnimatedHeader } from "@/components/animated-header";
import { BentoGrid, BentoItem } from "@/components/bento-grid";
import { ChatPanel } from "@/components/chat/chat-panel";
import { CreativeToolPanel } from "@/components/creative-tool/creative-tool-panel";
import { ImageGenerationPanel } from "@/components/image-generation/image-generation-panel";
import { Bot, MessageSquare, ImageIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-background min-h-screen w-full">
      <div className="p-4">
        <BentoGrid>
          <BentoItem
            className="md:col-span-2 row-span-1 md:row-span-2"
            title="Chat"
            icon={<MessageSquare />}
          >
            <div className="h-full max-h-[calc(100vh-10rem)]">
              <ChatPanel />
            </div>
          </BentoItem>
          <BentoItem
            className="row-span-1 md:row-span-2"
            title="Canvas"
            icon={<ImageIcon />}
          >
             <div className="h-full max-h-[calc(100vh-10rem)]">
              <ImageGenerationPanel />
            </div>
          </BentoItem>
          <BentoItem
            className="row-span-1"
            title="Agent"
            icon={<Bot />}
          >
             <div className="h-full max-h-[calc(100vh-10rem)]">
               <CreativeToolPanel />
            </div>
          </BentoItem>
           <BentoItem
            className="row-span-1 relative"
            title="Sentinel"
            background="none"
          >
            <div className="absolute top-0 left-0 w-full h-full">
              <AnimatedHeader />
            </div>
          </BentoItem>
        </BentoGrid>
      </div>
    </div>
  );
}