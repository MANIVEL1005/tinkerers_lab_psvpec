
'use client';

import { useUser, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState, lazy, Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then(module => ({ default: module.AdminDashboard }))
);

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const adminEmail = 'abinamani123@gmail.com';

  useEffect(() => {
    if (isUserLoading) {
      return;
    }

    if (!user) {
      router.push('/admin/login?from=/admin');
      return;
    }

    if (user.email === adminEmail) {
      setIsAdmin(true);
    } else {
      toast({
        title: 'Access Denied',
        description: 'You do not have permission to view this page.',
        variant: 'destructive',
      });
      router.push('/dashboard');
      setIsAdmin(false);
    }
  }, [user, isUserLoading, router, toast]);

  if (isAdmin === null || isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Verifying permissions...</p>
      </div>
    );
  }

  if (isAdmin) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Suspense fallback={
          <div className="flex h-screen items-center justify-center">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Loading Dashboard...</p>
          </div>
        }>
          <AdminDashboard />
        </Suspense>
      </div>
    );
  }

  // This will be shown briefly before the redirect happens for non-admins.
  return (
    <div className="flex h-screen items-center justify-center">
      <p className="text-muted-foreground">Access Denied. Redirecting...</p>
    </div>
  );
}

    