
'use client';

import { useAuthGuard } from '@/hooks/useAuthGuard';
import { ChatView } from './components/chat-view';
import { Loader2 } from 'lucide-react';

export default function ChatPage() {
  const { user, isUserLoading } = useAuthGuard({ requireAuth: true });

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-12 h-[calc(100vh-10rem)]">
      <ChatView 
        user={{
          name: user.displayName || user.email || 'Anonymous',
          avatarUrl: `https://avatar.vercel.sh/${user.uid}`
        }}
      />
    </div>
  );
}
