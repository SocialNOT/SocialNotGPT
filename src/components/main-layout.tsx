"use client";

import { useState } from "react";
import { Bot, Image as ImageIcon, MessageSquare, Plus } from "lucide-react";
import { ChatPanel } from "./chat/chat-panel";
import { ImageGenerationPanel } from "./image-generation/image-generation-panel";
import { CreativeToolPanel } from "./creative-tool/creative-tool-panel";
import { Logo } from "./icons/logo";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function MainLayout() {
  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex justify-center items-center gap-4 py-2 border-b">
        <Logo className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-headline font-bold tracking-tighter">
          OpenSourceAI
        </h1>
      </div>

      {/* Mobile View */}
      <main className="flex-grow overflow-y-auto p-2 md:p-4 md:hidden">
        <ChatPanel />
      </main>
      <footer className="md:hidden fixed bottom-4 right-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" className="rounded-full h-14 w-14 shadow-lg">
              <Plus className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[85%] flex flex-col">
            <SheetHeader className="text-left">
              <SheetTitle>Creative Tools</SheetTitle>
            </SheetHeader>
            <Tabs defaultValue="canvas" className="flex-grow flex flex-col overflow-hidden">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="canvas">
                  <ImageIcon className="h-4 w-4 mr-2" /> Canvas
                </TabsTrigger>
                <TabsTrigger value="agent">
                  <Bot className="h-4 w-4 mr-2" /> Agent
                </TabsTrigger>
              </TabsList>
              <TabsContent value="canvas" className="flex-grow overflow-auto mt-2">
                <ImageGenerationPanel />
              </TabsContent>
              <TabsContent value="agent" className="flex-grow overflow-auto mt-2">
                <CreativeToolPanel />
              </TabsContent>
            </Tabs>
          </SheetContent>
        </Sheet>
      </footer>

      {/* Desktop View */}
      <div className="hidden md:grid flex-grow grid-cols-1 md:grid-cols-3 gap-4 p-4 overflow-hidden">
        <div className="md:col-span-2 flex flex-col overflow-hidden">
          <ChatPanel />
        </div>
        <div className="flex flex-col gap-4 overflow-hidden">
          <CreativeToolPanel />
          <ImageGenerationPanel />
        </div>
      </div>
    </div>
  );
}
