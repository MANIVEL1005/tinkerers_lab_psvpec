
'use client';

import { useAuthGuard } from '@/hooks/useAuthGuard';
import { AdminDashboard } from './components/AdminDashboard';
import { Loader2 } from 'lucide-react';

export default function AdminPage() {
  const { user, isAdmin, isCheckingAdmin } = useAuthGuard({ requireAdmin: true, redirectUnauthenticated: '/admin/login' });

  // Show a loading spinner while the initial auth check AND admin status check are running.
  if (isCheckingAdmin) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Verifying permissions...</p>
      </div>
    );
  }

  // After all checks are complete, if the user is an admin, show the dashboard.
  if (user && isAdmin) {
    return (
      <div className="container mx-auto px-4 py-12">
          <AdminDashboard />
      </div>
    );
  }
  
  // If the checks are done and the user is not an authorized admin, show access denied.
  // The guard handles redirecting unauthenticated users.
  return (
      <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground mt-4">You do not have permission to view this page.</p>
      </div>
  );
}
