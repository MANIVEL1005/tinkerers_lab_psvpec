
'use client';

import { useUser, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AdminDashboard } from './components/AdminDashboard';
import { doc, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isUserLoading || !firestore) {
      // Wait for user and firestore to be available
      return; 
    }

    if (!user) {
      router.push('/admin/login');
      return;
    }

    const checkAdminStatus = async () => {
      try {
        // 1. Check custom claims first for efficiency.
        const idTokenResult = await user.getIdTokenResult();
        if (idTokenResult.claims.admin === true) {
          setIsAdmin(true);
          return;
        }

        // 2. Fallback to checking Firestore document role.
        const userDocRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists() && userDoc.data().role === 'admin') {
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
      } catch (error) {
        console.error("Error checking admin status:", error);
        setIsAdmin(false);
        toast({
          title: 'Error',
          description: 'Could not verify admin status. Redirecting.',
          variant: 'destructive',
        });
        router.push('/dashboard');
      }
    };

    checkAdminStatus();
  }, [user, isUserLoading, firestore, router, toast]);

  // Render a loading state while checking permissions
  if (isAdmin === null || isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Verifying permissions...</p>
      </div>
    );
  }

  // If the check completed and user is an admin, render the dashboard
  if (isAdmin) {
    return (
      <div className="container mx-auto px-4 py-12">
        <AdminDashboard />
      </div>
    );
  }

  // If the check completed and user is not an admin, this part should ideally not be reached
  // as the useEffect hook will have already initiated a redirect.
  // This is a fallback.
  return (
    <div className="flex h-screen items-center justify-center">
      <p className="text-muted-foreground">Access Denied. Redirecting...</p>
    </div>
  );
}
