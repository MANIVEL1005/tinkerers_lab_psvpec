
'use client';

import { useUser, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState, lazy, Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then(module => ({ default: module.AdminDashboard }))
);

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isUserLoading || !firestore) {
      return;
    }

    if (!user) {
      router.push('/admin/login?from=/admin');
      return;
    }

    const checkAdminStatus = async () => {
      let userIsAdmin = false;
      try {
        // First, check for custom claim
        const idTokenResult = await user.getIdTokenResult();
        if (idTokenResult.claims.admin === true) {
          userIsAdmin = true;
        } else {
          // As a fallback, check the user's document in Firestore
          const userDocRef = doc(firestore, 'users', user.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists() && userDoc.data().role === 'admin') {
            userIsAdmin = true;
          }
        }
      } catch (error) {
        console.error("Error checking admin status:", error);
        userIsAdmin = false;
      }

      if (!userIsAdmin) {
        toast({
          title: 'Access Denied',
          description: 'You do not have permission to view this page.',
          variant: 'destructive',
        });
        router.push('/dashboard');
      }
      
      setIsAdmin(userIsAdmin);
    };

    checkAdminStatus();
  }, [user, isUserLoading, firestore, router, toast]);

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
