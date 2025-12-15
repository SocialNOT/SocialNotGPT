
"use client";

import React, { useState } from "react";
import { Bot, ImageIcon, MessageSquare, Wand2 } from "lucide-react";
import { ChatPanel } from "./chat/chat-panel";
import { ImageGenerationPanel } from "./image-generation/image-generation-panel";
import { CreativeToolPanel } from "./creative-tool/creative-tool-panel";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "chat", label: "Chat", icon: MessageSquare, component: <ChatPanel /> },
  { id: "canvas", label: "Canvas", icon: ImageIcon, component: <ImageGenerationPanel /> },
  { id: "agent", label: "Agent", icon: Bot, component: <CreativeToolPanel /> },
];

export function AppShell() {
  const [activeTab, setActiveTab] = useState("chat");

  const ActiveComponent = NAV_ITEMS.find((item) => item.id === activeTab)?.component;

  return (
    <div className="flex h-screen w-full bg-background">
      {/* Sidebar for Desktop */}
      <nav className="hidden md:flex flex-col items-center gap-4 p-4 border-r">
        <div className="p-2 rounded-lg bg-primary text-primary-foreground mb-4">
            <Wand2 className="h-6 w-6" />
        </div>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-lg text-xs text-muted-foreground transition-colors",
              activeTab === item.id ? "bg-accent text-accent-foreground" : "hover:bg-accent/50"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {ActiveComponent}
      </main>

      {/* Bottom Nav for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 flex justify-around items-center p-2 border-t bg-background z-10">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-lg text-xs transition-colors w-20",
              activeTab === item.id
                ? "text-primary"
                : "text-muted-foreground hover:text-primary"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
