
'use client';

import { AdminDashboard } from './components/AdminDashboard';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // This check runs only on the client-side
    const adminStatus = localStorage.getItem('isAdminLoggedIn');
    if (adminStatus === 'true') {
      setIsLoggedIn(true);
    } else {
      router.push('/admin/login');
    }
    setIsChecking(false);
  }, [router]);

  if (isChecking) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Verifying permissions...</p>
      </div>
    );
  }

  if (isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-12">
          <AdminDashboard />
      </div>
    );
  }
  
  // This will be shown briefly before redirecting if not logged in.
  return (
      <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold">Redirecting...</h1>
          <p className="text-muted-foreground mt-4">You must be an authorized admin to view this page.</p>
      </div>
  );
}
