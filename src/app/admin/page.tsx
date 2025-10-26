
'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState, lazy, Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { doc } from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';

// Lazy load the dashboard component to improve initial page load time
const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then(module => ({ default: module.AdminDashboard }))
);

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  
  // Memoize the document reference to prevent re-renders
  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userDocRef);

  // State to track if the initial auth check is complete
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    // Wait until Firebase auth state is resolved
    if (isUserLoading) {
      return; 
    }

    // If no user is logged in, redirect to the admin login page
    if (!user) {
      router.push('/admin/login?from=/admin');
      return;
    }
    
    // Once we have a user, wait for their profile to load to check their role
    if (isProfileLoading) {
        return;
    }

    // After profile is loaded, check the role
    if (userProfile?.role !== 'admin') {
      // If the user is not an admin, show an error and redirect
      toast({
        title: 'Access Denied',
        description: 'You do not have permission to view this page.',
        variant: 'destructive',
      });
      router.push('/dashboard'); // Redirect non-admins to their own dashboard
    } else {
      // If user is an admin, grant access
      setAuthChecked(true);
    }
    
  }, [user, isUserLoading, userProfile, isProfileLoading, router, toast]);

  // Show a loading indicator while checking authentication and profile
  if (!authChecked || isUserLoading || isProfileLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Verifying permissions...</p>
      </div>
    );
  }

  // If the user is a confirmed admin, render the dashboard
  if (userProfile?.role === 'admin') {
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

  // Fallback for non-admins, shown briefly before redirect
  return (
    <div className="flex h-screen items-center justify-center">
      <p className="text-muted-foreground">Access Denied. Redirecting...</p>
    </div>
  );
}
