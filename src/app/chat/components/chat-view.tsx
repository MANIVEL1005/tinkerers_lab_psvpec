"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  Timestamp,
  serverTimestamp,
} from "firebase/firestore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Loader2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AnimatePresence, motion } from "framer-motion";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";

interface ChatViewProps {
  user: {
    name: string;
    avatarUrl: string;
  };
}

interface Message {
  id: string;
  name: string;
  text: string;
  avatarUrl: string;
  timestamp: Timestamp | null;
}

export function ChatView({ user }: ChatViewProps) {
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const firestore = useFirestore();

  const messagesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "messages"), orderBy("timestamp", "asc"));
  }, [firestore]);

  const { data: messages, isLoading } = useCollection<Message>(messagesQuery);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === "" || !firestore) return;

    setSending(true);
    await addDoc(collection(firestore, "messages"), {
      name: user.name,
      text: newMessage,
      avatarUrl: user.avatarUrl,
      timestamp: serverTimestamp(),
    });
    setNewMessage("");
    setSending(false);
  };

  return (
    <div className="flex flex-col h-full bg-card/50 rounded-lg border border-border/50">
      <div className="p-4 border-b border-border/50">
        <h2 className="text-xl font-bold">Community Chat</h2>
      </div>
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          <AnimatePresence>
            {isLoading && (
              <div className="flex justify-center items-center h-full">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            )}
            {messages && messages.map((message) => (
              <motion.div
                key={message.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex items-start gap-3 ${
                  message.name === user.name ? "justify-end" : ""
                }`}
              >
                {message.name !== user.name && (
                    <Avatar className="h-10 w-10">
                    <AvatarImage src={message.avatarUrl} alt={message.name} />
                    <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                )}
                <div className={`flex flex-col ${message.name === user.name ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-xs md:max-w-md p-3 rounded-lg ${
                      message.name === user.name
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="text-sm font-bold mb-1 opacity-80">{message.name}</p>
                    <p>{message.text}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                     {message.timestamp?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                 {message.name === user.name && (
                    <Avatar className="h-10 w-10">
                    <AvatarImage src={message.avatarUrl} alt={message.name} />
                    <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </ScrollArea>
      <div className="p-4 border-t border-border/50">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            autoComplete="off"
            disabled={sending}
          />
          <Button type="submit" size="icon" disabled={sending || !newMessage.trim()}>
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
