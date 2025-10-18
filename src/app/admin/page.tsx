
'use client';

import { useUser, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AdminDashboard } from './components/AdminDashboard';
import { doc, getDoc } from 'firebase/firestore';

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    if (!isUserLoading) {
      if (!user || !firestore) {
        router.push('/admin/login');
        return;
      }
      
      const checkAdminStatus = async () => {
        const userDocRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        const idTokenResult = await user.getIdTokenResult();
        const userIsAdmin = !!idTokenResult.claims.admin || (userDoc.exists() && userDoc.data().role === 'admin');
        
        if (userIsAdmin) {
            setIsAdmin(true);
        } else {
            setIsAdmin(false);
            toast({
                title: 'Access Denied',
                description: 'You do not have permission to view this page.',
                variant: 'destructive',
            });
            router.push('/dashboard'); // Redirect non-admins
        }
      };

      checkAdminStatus();
    }
  }, [user, isUserLoading, firestore, router]);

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
