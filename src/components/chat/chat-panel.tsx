'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Plus, Bot, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage, type Message } from './chat-message';
import { generateChatResponse } from '@/lib/actions';
import { Card } from '@/components/ui/card';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ImageGenerationPanel } from '../image-generation/image-generation-panel';
import { CreativeToolPanel } from '../creative-tool/creative-tool-panel';

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector(
        'div[data-radix-scroll-area-viewport]'
      );
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Add a placeholder for the assistant's message
    const assistantMessageId = (Date.now() + 1).toString();
    const assistantMessagePlaceholder: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      isLoading: true,
    };
    setMessages((prev) => [...prev, assistantMessagePlaceholder]);

    try {
      const result = await generateChatResponse({ topic: input });
      const assistantMessage: Message = {
        id: assistantMessageId,
        role: 'assistant',
        content: result.prompt,
      };

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId ? assistantMessage : msg
        )
      );
    } catch (error) {
      console.error('Failed to get chat response:', error);
      const errorMessage: Message = {
        id: assistantMessageId,
        role: 'assistant',
        content: "Sorry, I couldn't process your request. Please try again.",
        isError: true,
      };
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId ? errorMessage : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-full border-0 rounded-lg shadow-none">
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-4 pb-24 md:pb-0">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground p-8">
              <p className="font-headline text-lg mb-2">
                Welcome to OpenSourceAI Chat
              </p>
              <p className="text-sm">
                Start a conversation by typing a message below.
              </p>
            </div>
          )}
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form onSubmit={handleSubmit} className="flex items-start space-x-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden flex-shrink-0"
              >
                <Plus className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[85%] flex flex-col">
              <SheetHeader className="text-left">
                <SheetTitle>Creative Tools</SheetTitle>
              </SheetHeader>
              <Tabs
                defaultValue="canvas"
                className="flex-grow flex flex-col overflow-hidden"
              >
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="canvas">
                    <ImageIcon className="h-4 w-4 mr-2" /> Canvas
                  </TabsTrigger>
                  <TabsTrigger value="agent">
                    <Bot className="h-4 w-4 mr-2" /> Agent
                  </TabsTrigger>
                </TabsList>
                <TabsContent
                  value="canvas"
                  className="flex-grow overflow-auto mt-2"
                >
                  <ImageGenerationPanel />
                </TabsContent>
                <TabsContent
                  value="agent"
                  className="flex-grow overflow-auto mt-2"
                >
                  <CreativeToolPanel />
                </TabsContent>
              </Tabs>
            </SheetContent>
          </Sheet>
          <Textarea
            value={input}
            onChange={handleInputChange}
            placeholder="Type your message here..."
            className="flex-grow resize-none"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
              }
            }}
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            disabled={isLoading || !input.trim()}
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </Card>
  );
}