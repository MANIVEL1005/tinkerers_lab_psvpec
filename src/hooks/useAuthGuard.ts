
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
    if (isUserLoading) {
      return; // Wait until user auth state is resolved
    }

    if (user) {
      // If we need to check for admin, do it now
      if (requireAdmin) {
        user.getIdTokenResult()
          .then(idTokenResult => {
            const userIsAdmin = !!idTokenResult.claims.admin;
            setIsAdmin(userIsAdmin);
            if (!userIsAdmin) {
              router.push(redirectUnauthorized);
            }
          })
          .catch(() => {
            // Error getting token, treat as not admin
            setIsAdmin(false);
            router.push(redirectUnauthorized);
          })
          .finally(() => {
            setIsCheckingAdmin(false);
          });
      } else {
        // Not checking for admin, so we're done with checks
        setIsAdmin(false); // Not an admin context
        setIsCheckingAdmin(false);
      }
    } else {
      // No user is logged in
      setIsAdmin(false);
      setIsCheckingAdmin(false);
      if (requireAuth || requireAdmin) {
        router.push(redirectUnauthenticated);
      }
    }
  }, [user, isUserLoading, requireAuth, requireAdmin, router, redirectUnauthenticated, redirectUnauthorized]);

  return { user, isUserLoading, userError, isAdmin, isCheckingAdmin };
};
