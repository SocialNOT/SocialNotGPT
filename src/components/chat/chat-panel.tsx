'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage, type Message } from './chat-message';
import { generateChatResponse } from '@/lib/actions';
import { Card } from '@/components/ui/card';
import { WelcomeScreen } from './welcome-screen';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { CreationStation } from '../creation-station/creation-station';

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
    <Card className="flex flex-col h-full border-0 rounded-none shadow-none bg-transparent">
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-4 h-full">
          {messages.length === 0 ? (
            <WelcomeScreen />
          ) : (
            messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))
          )}
        </div>
      </ScrollArea>
      <div className="p-2 border-t bg-transparent">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-start gap-2"
        >
          <Textarea
            value={input}
            onChange={handleInputChange}
            placeholder="Type your message here..."
            className="flex-grow resize-none pr-20 bg-background/50"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
              }
            }}
            disabled={isLoading}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
            <Drawer>
              <DrawerTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="flex-shrink-0"
                >
                  <Wand2 className="h-5 w-5" />
                </Button>
              </DrawerTrigger>
              <DrawerContent className="h-[85%] flex flex-col p-2">
                <DrawerHeader className="text-left p-4">
                  <DrawerTitle>Creative Tools</DrawerTitle>
                </DrawerHeader>
                <CreationStation />
              </DrawerContent>
            </Drawer>
            <Button
              type="submit"
              size="icon"
              variant="ghost"
              disabled={isLoading || !input.trim()}
              className="flex-shrink-0"
            >
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </form>
      </div>
    </Card>
  );
}
