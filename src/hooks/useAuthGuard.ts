
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';

interface AuthGuardOptions {
  requireAuth?: boolean;
  redirectUnauthenticated?: string;
}

// This hook is now simplified and only handles regular user authentication.
// Admin checks are handled separately in the admin page component.
export const useAuthGuard = (options: AuthGuardOptions = {}) => {
  const { 
    requireAuth = false, 
    redirectUnauthenticated = '/login',
  } = options;

  const { user, isUserLoading, userError } = useUser();
  const router = useRouter();

  useEffect(() => {
    // Don't do anything until Firebase auth state is resolved.
    if (isUserLoading) {
      return;
    }

    // If there's no user, and auth is required, redirect.
    if (!user && requireAuth) {
      router.push(redirectUnauthenticated);
      return;
    }
  }, [user, isUserLoading, requireAuth, router, redirectUnauthenticated]);

  return { user, isUserLoading, userError };
};
