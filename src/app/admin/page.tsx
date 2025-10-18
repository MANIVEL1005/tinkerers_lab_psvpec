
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
    if (!isUserLoading) {
      if (!user || !firestore) {
        router.push('/admin/login');
        return;
      }
      
      const checkAdminStatus = async () => {
        try {
          const userDocRef = doc(firestore, 'users', user.uid);
          const userDoc = await getDoc(userDocRef);
          
          let userIsAdmin = false;
          if (userDoc.exists() && userDoc.data().role === 'admin') {
              userIsAdmin = true;
          } else {
            // Fallback to check custom claims if they exist
            const idTokenResult = await user.getIdTokenResult();
            userIsAdmin = !!idTokenResult.claims.admin;
          }
          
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
        } catch (error) {
            console.error("Error checking admin status:", error);
            setIsAdmin(false);
            toast({
                title: 'Error',
                description: 'Could not verify admin status. Please try again.',
                variant: 'destructive',
            });
            router.push('/dashboard');
        }
      };

      checkAdminStatus();
    }
  }, [user, isUserLoading, firestore, router, toast]);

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
