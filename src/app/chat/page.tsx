"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { generateChatAvatar } from "@/ai/flows/generate-chat-avatar";
import { NamePrompt } from "./components/name-prompt";
import { ChatView } from "./components/chat-view";

export default function ChatPage() {
  const [user, setUser] = useState<{ name: string; avatarUrl: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleNameSubmit = async (name: string) => {
    setLoading(true);
    try {
      const result = await generateChatAvatar({ userName: name });
      setUser({ name, avatarUrl: result.avatarDataUri });
    } catch (error) {
      console.error("Failed to generate avatar:", error);
      toast({
        title: "Error",
        description: "Could not generate an avatar. Please try again.",
        variant: "destructive",
      });
      // Fallback to a default state or allow retry without avatar
      // For now, we'll just stop the process.
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 flex-grow">
        <div className="h-[calc(100vh-10rem)] max-w-4xl mx-auto">
      {!user ? (
        <NamePrompt onNameSubmit={handleNameSubmit} loading={loading} />
      ) : (
        <ChatView user={user} />
      )}
      </div>
    </div>
  );
}
