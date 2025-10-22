"use client";

import { useStreamableText } from "@/lib/hooks/use-streamable-text";

export function StreamableText({ text }: { text: string }) {
  const streamableText = useStreamableText(text);

  return <>{streamableText}</>;
}
