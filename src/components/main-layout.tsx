"use client";

import React, { useState } from "react";
import { Bot, Image as ImageIcon, Sparkles, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { ChatPanel } from "./chat/chat-panel";
import { ImageGenerationPanel } from "./image-generation/image-generation-panel";
import { CreativeToolPanel } from "./creative-tool/creative-tool-panel";
import { Logo } from "./icons/logo";
import { Button } from "./ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const navItems = [
  {
    id: "chat",
    label: "Chat",
    icon: MessageSquare,
    component: <ChatPanel />,
  },
  {
    id: "generate",
    label: "Generate Image",
    icon: ImageIcon,
    component: <ImageGenerationPanel />,
  },
  {
    id: "creative",
    label: "Creative Prompt",
    icon: Sparkles,
    component: <CreativeToolPanel />,
  },
];

export function MainLayout() {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState(navItems[0].id);

  const activeComponent = navItems.find(
    (item) => item.id === activeTab
  )?.component;

  if (isMobile) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex-grow p-4 overflow-y-auto">{activeComponent}</div>
        <nav className="sticky bottom-0 left-0 right-0 border-t bg-background/80 backdrop-blur-sm">
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                className={cn(
                  "flex flex-col items-center justify-center h-full space-y-1",
                  activeTab === item.id
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon className="h-6 w-6" />
                <span className="text-xs">{item.label}</span>
              </Button>
            ))}
          </div>
        </nav>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Tabs defaultValue="chat" className="w-full">
        <div className="flex justify-center mb-8">
            <div className="flex items-center gap-4">
                <Logo className="h-10 w-10 text-primary"/>
                <h1 className="text-4xl font-headline font-bold tracking-tighter">OpenSourceAI</h1>
            </div>
        </div>
        <div className="flex justify-center">
            <TabsList className="grid w-full max-w-lg grid-cols-3">
                {navItems.map((item) => (
                <TabsTrigger key={item.id} value={item.id}>
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.label}
                </TabsTrigger>
                ))}
            </TabsList>
        </div>

        {navItems.map((item) => (
          <TabsContent key={item.id} value={item.id} className="mt-8">
            {item.component}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
