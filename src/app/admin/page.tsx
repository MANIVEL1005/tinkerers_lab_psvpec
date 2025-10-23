
'use client';

import { useUser, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState, lazy, Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

// Lazily load the AdminDashboard component. It will only be imported by the browser if isAdmin becomes true.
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
    // Wait until authentication is resolved and firestore is available.
    if (isUserLoading || !firestore) {
      return;
    }

    // If no user is logged in, redirect to the admin login page.
    if (!user) {
      router.push('/admin/login?from=/admin');
      return;
    }

    const checkAdminStatus = async () => {
      let userIsAdmin = false;
      try {
        // 1. Check for custom 'admin' claim for efficiency.
        const idTokenResult = await user.getIdTokenResult();
        if (idTokenResult.claims.admin === true) {
          userIsAdmin = true;
        } else {
          // 2. Fallback to checking the user's document in Firestore.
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

      // If the user is not an admin, show an error and redirect.
      if (!userIsAdmin) {
        toast({
          title: 'Access Denied',
          description: 'You do not have permission to view this page.',
          variant: 'destructive',
        });
        router.push('/dashboard');
      }
      
      // Set the final admin status. This will trigger the conditional rendering.
      setIsAdmin(userIsAdmin);
    };

    checkAdminStatus();
  }, [user, isUserLoading, firestore, router, toast]);

  // While checking permissions, show a loading indicator.
  if (isAdmin === null || isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Verifying permissions...</p>
      </div>
    );
  }

  // Only if the user is confirmed as an admin, render the dashboard.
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

  // This fallback will be shown briefly while a non-admin is being redirected.
  return (
    <div className="flex h-screen items-center justify-center">
      <p className="text-muted-foreground">Access Denied. Redirecting...</p>
    </div>
  );
}
