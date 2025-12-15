"use client";
import React, { useState } from 'react';
import { MessageSquare, Bot, ImageIcon, Volume2 } from 'lucide-react';
import { ChatPanel } from '@/components/chat/chat-panel';
import { ImageGenerationPanel } from '@/components/image-generation/image-generation-panel';
import { CreativeToolPanel } from '@/components/creative-tool/creative-tool-panel';
import { AudioGenerationPanel } from '@/components/audio-generation/audio-generation-panel';
import { cn } from '@/lib/utils';
import { Logo } from './icons/logo';
import { useIsMobile } from '@/hooks/use-mobile';
import { Card, CardContent } from './ui/card';

const navItems = [
  { id: 'chat', label: 'Chat', icon: MessageSquare },
  { id: 'canvas', label: 'Canvas', icon: ImageIcon },
  { id: 'agent', label: 'Agent', icon: Bot },
  { id: 'audio', label: 'Audio', icon: Volume2 },
];

const panels: { [key: string]: React.ComponentType } = {
  chat: ChatPanel,
  canvas: ImageGenerationPanel,
  agent: CreativeToolPanel,
  audio: AudioGenerationPanel,
};

export function AppShell() {
  const [activeView, setActiveView] = useState('chat');
  const isMobile = useIsMobile();
  const ActivePanel = panels[activeView];

  if (isMobile) {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex-grow overflow-y-auto">
           <Card className="h-full border-0 shadow-none rounded-none bg-secondary/30">
             <CardContent className="p-2 md:p-4 h-full">
                <ActivePanel />
             </CardContent>
           </Card>
        </div>
        <nav className="border-t bg-background">
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={cn(
                  'flex flex-col items-center justify-center w-full h-full text-xs font-medium transition-colors',
                  activeView === item.id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:bg-muted/50'
                )}
              >
                <item.icon className="h-5 w-5 mb-1" />
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </div>
    );
  }

  return (
    <div className="flex h-full bg-background">
      <nav className="w-64 border-r bg-secondary/30 flex flex-col p-4">
        <div className="flex items-center gap-2 p-2 mb-4">
          <Logo className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-headline font-bold">OpenSourceAI</h1>
        </div>
        <div className="flex flex-col gap-2">
            {navItems.map((item) => (
            <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                activeView === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                )}
            >
                <item.icon className="h-5 w-5" />
                {item.label}
            </button>
            ))}
        </div>
      </nav>
      <div className="flex-grow overflow-y-auto">
        <Card className="h-full border-0 shadow-none rounded-none">
            <CardContent className="p-4 md:p-6 h-full">
                <ActivePanel />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
