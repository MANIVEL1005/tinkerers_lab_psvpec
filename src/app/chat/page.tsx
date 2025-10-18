
'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateChatAvatar } from '@/ai/flows/generate-chat-avatar';
import { ChatView } from './components/chat-view';

export default function ChatPage() {
  const { user: authUser, isUserLoading } = useUser();
  const router = useRouter();
  const [chatUser, setChatUser] = useState<{ name: string; avatarUrl: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading) {
      if (!authUser) {
        router.push('/login');
      } else {
        const prepareChatUser = async () => {
          setLoading(true);
          try {
            const userName = authUser.displayName || authUser.email || 'Anonymous';
            const result = await generateChatAvatar({ userName });
            setChatUser({ name: userName, avatarUrl: result.avatarDataUri });
          } catch (error) {
            console.error('Failed to generate avatar:', error);
            toast({
              title: 'Avatar Error',
              description: 'Could not generate a custom avatar. Using a default.',
              variant: 'destructive',
            });
            // Fallback to a default state
             setChatUser({ name: authUser.displayName || 'User', avatarUrl: `https://avatar.vercel.sh/${authUser.uid}` });
          } finally {
            setLoading(false);
          }
        };
        prepareChatUser();
      }
    }
  }, [authUser, isUserLoading, router, toast]);

  if (isUserLoading || loading || !chatUser) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 flex-grow">
      <div className="h-[calc(100vh-10rem)] max-w-4xl mx-auto">
        <ChatView user={chatUser} />
      </div>
    </div>
  );
}
