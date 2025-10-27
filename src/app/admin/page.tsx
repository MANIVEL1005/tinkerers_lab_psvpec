
'use client';

import { useAuthGuard } from '@/hooks/useAuthGuard';
import { AdminDashboard } from './components/AdminDashboard';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const { user, isAdmin, isCheckingAdmin } = useAuthGuard({ requireAdmin: true, redirectUnauthenticated: '/admin/login' });

  if (isCheckingAdmin) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Verifying permissions...</p>
      </div>
    );
  }

  // After checks, if the user is not an admin, show access denied.
  // The guard handles the redirect for unauthenticated users.
  if (!user || !isAdmin) {
    return (
        <div className="container mx-auto px-4 py-12 text-center">
            <h1 className="text-3xl font-bold">Access Denied</h1>
            <p className="text-muted-foreground mt-4">You do not have permission to view this page.</p>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <AdminDashboard />
    </div>
  );
}
