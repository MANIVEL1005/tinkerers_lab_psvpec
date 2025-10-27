
'use client';

import { useAuthGuard } from '@/hooks/useAuthGuard';
import { DashboardTabs } from './components/DashboardTabs';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const { user, isUserLoading } = useAuthGuard({ requireAuth: true });

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-2">User Dashboard</h1>
      <p className="text-muted-foreground mb-8">Manage your profile, projects, and tasks.</p>
      <DashboardTabs userId={user.uid} />
    </div>
  );
}
