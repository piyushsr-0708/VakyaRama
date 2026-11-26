"use client";

import { useRef, useState } from "react";
import {
  allDiscoverSourceIds,
  discoverSources,
  type DiscoverSourceId,
} from "@/lib/discover/sources";

export type DiscoverMessage = {
  id: number;
  kind: "user" | "system";
  text: string;
  sourceIds?: DiscoverSourceId[];
};

export function useDiscoverSession() {
  const [selectedSourceIds, setSelectedSourceIds] =
    useState<DiscoverSourceId[]>(allDiscoverSourceIds);
  const [messages, setMessages] = useState<DiscoverMessage[]>([]);
  const nextMessageId = useRef(0);

  function toggleSource(sourceId: DiscoverSourceId) {
    setSelectedSourceIds((current) => {
      if (current.includes(sourceId)) {
        if (current.length === 1) return current;
        return current.filter((id) => id !== sourceId);
      }
      return discoverSources
        .map((source) => source.id)
        .filter((id) => id === sourceId || current.includes(id));
    });
  }

  function toggleAllSources() {
    setSelectedSourceIds((current) =>
      current.length === allDiscoverSourceIds.length
        ? [allDiscoverSourceIds[0]]
        : allDiscoverSourceIds,
    );
  }

  function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text) return false;

    const messageId = nextMessageId.current;
    nextMessageId.current += 2;
    const sourceIds = [...selectedSourceIds];

    setMessages((current) => [
      ...current,
      { id: messageId, kind: "user", text, sourceIds },
      {
        id: messageId + 1,
        kind: "system",
        text: "AI response generation is not connected yet. Your message stays on this page only; no answer has been generated.",
      },
    ]);
    return true;
  }

  return {
    messages,
    selectedSourceIds,
    toggleAllSources,
    sendMessage,
    toggleSource,
  };
}
