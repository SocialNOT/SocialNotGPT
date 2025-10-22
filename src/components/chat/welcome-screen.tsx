"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Sun, Zap } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

const facts = [
    "The first computer programmer was a woman named Ada Lovelace.",
    "A group of flamingos is called a 'flamboyance'.",
    "The Eiffel Tower can be 15 cm taller during the summer.",
    "The unicorn is the national animal of Scotland.",
    "There are more possible iterations of a game of chess than there are atoms in the known universe.",
];

export function WelcomeScreen() {
  const [dateTime, setDateTime] = useState<Date | null>(null);
  const [fact, setFact] = useState<string | null>(null);

  useEffect(() => {
    // These will only run on the client, after initial hydration
    setDateTime(new Date());
    setFact(facts[Math.floor(Math.random() * facts.length)]);
  }, []); // Empty dependency array ensures this runs once on mount


  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-4">
      <h2 className="text-2xl font-headline font-bold text-foreground mb-2">Welcome to OpenSourceAI</h2>
      <p className="mb-8 text-sm">Start a conversation below or explore today's info.</p>

      <Tabs defaultValue="today" className="w-full max-w-sm">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="today">
            <Calendar className="mr-2 h-4 w-4" /> Today
          </TabsTrigger>
          <TabsTrigger value="weather">
            <Sun className="mr-2 h-4 w-4" /> Weather
          </TabsTrigger>
          <TabsTrigger value="fact">
            <Zap className="mr-2 h-4 w-4" /> Fact
          </TabsTrigger>
        </TabsList>
        <TabsContent value="today">
          <Card>
            <CardContent className="p-4 space-y-2">
                {dateTime ? (
                    <>
                        <p className="text-lg font-semibold">{dateTime.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        <p className="text-2xl font-bold font-code">{dateTime.toLocaleTimeString()}</p>
                    </>
                ) : (
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-48 mx-auto" />
                        <Skeleton className="h-8 w-32 mx-auto" />
                    </div>
                )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="weather">
          <Card>
            <CardContent className="p-4 space-y-2">
                <p className="text-lg font-semibold">Sunny</p>
                <p className="text-2xl font-bold font-code">25°C</p>
                <p className="text-xs text-muted-foreground">Weather data is a placeholder.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="fact">
          <Card>
            <CardContent className="p-4">
                {fact ? (
                    <p className="text-sm italic">"{fact}"</p>
                ) : (
                    <Skeleton className="h-10 w-full" />
                )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}