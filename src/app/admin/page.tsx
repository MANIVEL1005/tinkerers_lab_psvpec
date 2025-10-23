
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
    // If auth state is still loading, do nothing yet.
    if (isUserLoading) {
      return;
    }

    // If not loading and no user, redirect to admin login.
    if (!user) {
      router.push('/admin/login');
      return;
    }

    // If firestore isn't ready, wait.
    if (!firestore) {
        return;
    }
    
    const checkAdminStatus = async () => {
      try {
        let userIsAdmin = false;
        
        // 1. Check custom claims first. This is faster and more secure.
        try {
            const idTokenResult = await user.getIdTokenResult();
            if (idTokenResult.claims.admin === true) {
                userIsAdmin = true;
            }
        } catch (claimsError) {
             console.error("Could not get user claims, falling back to Firestore role.", claimsError);
        }

        // 2. Fallback to checking Firestore document if claims check fails or is false
        if (!userIsAdmin) {
            const userDocRef = doc(firestore, 'users', user.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists() && userDoc.data().role === 'admin') {
                userIsAdmin = true;
            }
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
            router.push('/dashboard'); // Redirect non-admins to their dashboard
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

  // Show a loading spinner while we verify the user's role.
  if (isUserLoading || isAdmin === null) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4">Verifying permissions...</p>
      </div>
    );
  }

  // If isAdmin is false, the useEffect hook will have already started the redirect.
  // This message is a fallback while the redirect happens.
  if (isAdmin === false) {
    return (
        <div className="flex h-screen items-center justify-center">
            <p>Access Denied. Redirecting...</p>
        </div>
    );
  }

  // Only render the AdminDashboard if the user is a confirmed admin.
  return (
    <div className="container mx-auto px-4 py-12">
      <AdminDashboard />
    </div>
  );
}
