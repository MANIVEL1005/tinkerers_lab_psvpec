
'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AdminDashboard } from './components/AdminDashboard';

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    if (!isUserLoading) {
      if (!user) {
        router.push('/admin/login');
        return;
      }
      
      user.getIdTokenResult().then(idTokenResult => {
        if (!!idTokenResult.claims.admin) {
            setIsAdmin(true);
        } else {
            setIsAdmin(false);
            router.push('/dashboard'); // Redirect non-admins
        }
      });
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || isAdmin === null) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (isAdmin === false) {
    // This is a fallback in case the redirect doesn't happen instantly.
    return (
        <div className="flex h-screen items-center justify-center">
            <p>You do not have permission to access this page. Redirecting...</p>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <AdminDashboard />
    </div>
  );
}
