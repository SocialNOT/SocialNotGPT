"use client";

import { useState } from "react";
import { Bot, Image as ImageIcon, MessageSquare } from "lucide-react";
import { ChatPanel } from "./chat/chat-panel";
import { ImageGenerationPanel } from "./image-generation/image-generation-panel";
import { CreativeToolPanel } from "./creative-tool/creative-tool-panel";
import { Logo } from "./icons/logo";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

type View = "chat" | "canvas" | "agent";

export function MainLayout() {
  const [activeView, setActiveView] = useState<View>("chat");

  const renderView = () => {
    switch (activeView) {
      case "chat":
        return <ChatPanel />;
      case "canvas":
        return <ImageGenerationPanel />;
      case "agent":
        return <CreativeToolPanel />;
      default:
        return <ChatPanel />;
    }
  };

  const NavButton = ({
    view,
    icon: Icon,
    label,
  }: {
    view: View;
    icon: React.ElementType;
    label: string;
  }) => (
    <Button
      variant="ghost"
      className={cn(
        "flex flex-col items-center h-full rounded-none w-full",
        activeView === view ? "bg-accent text-accent-foreground" : ""
      )}
      onClick={() => setActiveView(view)}
    >
      <Icon className="h-5 w-5 mb-1" />
      <span className="text-xs">{label}</span>
    </Button>
  );

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex justify-center items-center gap-4 py-2 border-b">
        <Logo className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-headline font-bold tracking-tighter">
          OpenSourceAI
        </h1>
      </div>
      <main className="flex-grow overflow-y-auto p-2 md:p-4">
        {renderView()}
      </main>
      <footer className="flex-shrink-0 border-t md:hidden">
        <nav className="h-16 flex justify-around items-center">
          <NavButton view="chat" icon={MessageSquare} label="Chat" />
          <NavButton view="canvas" icon={ImageIcon} label="Canvas" />
          <NavButton view="agent" icon={Bot} label="Agent" />
        </nav>
      </footer>
       <div className="hidden md:flex flex-grow grid-cols-1 md:grid-cols-3 gap-4 p-4 overflow-hidden">
        <div className="flex flex-col gap-4 overflow-hidden">
            <CreativeToolPanel />
            <ImageGenerationPanel />
        </div>
        <div className="md:col-span-2 flex flex-col overflow-hidden">
            <ChatPanel />
        </div>
      </div>
    </div>
  );
}
