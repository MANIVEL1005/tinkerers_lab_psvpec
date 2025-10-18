
'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { ChatView } from './components/chat-view';

export default function ChatPage() {
  const { user: authUser, isUserLoading } = useUser();
  const router = useRouter();
  const [chatUser, setChatUser] = useState<{ name: string; avatarUrl: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isUserLoading) {
      if (!authUser) {
        router.push('/login');
      } else {
        const userName = authUser.displayName || authUser.email || 'Anonymous';
        // Use a stable placeholder avatar service instead of the AI one.
        setChatUser({
          name: userName,
          avatarUrl: `https://avatar.vercel.sh/${authUser.uid}`,
        });
        setLoading(false);
      }
    }
  }, [authUser, isUserLoading, router]);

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
