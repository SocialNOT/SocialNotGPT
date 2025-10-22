'use client';

import { Logo } from './icons/logo';
import { ChatPanel } from './chat/chat-panel';
import { ImageGenerationPanel } from './image-generation/image-generation-panel';
import { CreativeToolPanel } from './creative-tool/creative-tool-panel';

export function MainLayout() {
  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex justify-center items-center gap-4 py-2 border-b md:hidden">
        <Logo className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-headline font-bold tracking-tighter">
          OpenSourceAI
        </h1>
      </div>

      {/* Mobile View */}
      <main className="flex-grow overflow-y-auto md:hidden">
        <ChatPanel />
      </main>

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