'use client';

import { useAuthGuard } from '@/hooks/useAuthGuard';
import { AdminDashboard } from './components/AdminDashboard';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const { user, isUserLoading, isAdmin, isCheckingAdmin } = useAuthGuard({ requireAdmin: true, redirectUnauthenticated: '/admin/login' });
  const router = useRouter();

  if (isUserLoading || isCheckingAdmin) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    // This case should be handled by the guard, but as a fallback.
    router.push('/admin/login');
    return null;
  }
  
  if (!isAdmin) {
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
