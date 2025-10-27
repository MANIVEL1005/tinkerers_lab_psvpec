
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';

interface AuthGuardOptions {
  requireAuth?: boolean;
  requireAdmin?: boolean;
  redirectUnauthenticated?: string;
  redirectUnauthorized?: string;
}

export const useAuthGuard = (options: AuthGuardOptions = {}) => {
  const { 
    requireAuth = false, 
    requireAdmin = false, 
    redirectUnauthenticated = '/login',
    redirectUnauthorized = '/'
  } = options;

  const { user, isUserLoading, userError } = useUser();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Don't do anything until Firebase auth state is resolved.
    if (isUserLoading) {
      return;
    }

    // If there's no user, and auth is required, redirect.
    if (!user && (requireAuth || requireAdmin)) {
      router.push(redirectUnauthenticated);
      setIsCheckingAdmin(false);
      return;
    }

    // If there is a user, and we need to check for admin status.
    if (user && requireAdmin) {
      setIsCheckingAdmin(true); // Start the admin check.
      user.getIdTokenResult()
        .then(idTokenResult => {
          const userIsAdmin = !!idTokenResult.claims.admin;
          setIsAdmin(userIsAdmin);
          if (!userIsAdmin) {
            router.push(redirectUnauthorized);
          }
        })
        .catch(() => {
          // Error getting token, assume not an admin.
          setIsAdmin(false);
          router.push(redirectUnauthorized);
        })
        .finally(() => {
          // Finished admin check.
          setIsCheckingAdmin(false);
        });
    } else {
      // If admin is not required, we're done checking.
      setIsAdmin(false);
      setIsCheckingAdmin(false);
    }
  }, [user, isUserLoading, requireAuth, requireAdmin, router, redirectUnauthenticated, redirectUnauthorized]);

  return { user, isUserLoading, userError, isAdmin, isCheckingAdmin };
};
