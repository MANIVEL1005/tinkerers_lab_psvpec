'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (typeof window !== 'undefined') {
    if (!getApps().length) {
      // Client-side initialization
      const firebaseApp = initializeApp(firebaseConfig);
      return getSdks(firebaseApp);
    }
    return getSdks(getApp());
  }
  
  // On the server, we might need a different initialization
  // or return a version that doesn't depend on client-side state.
  // For this app, client-side initialization is the primary path.
  // Returning a dummy or placeholder structure for server-side rendering
  // if direct firebase access isn't needed during SSR.
  if (!getApps().length) {
    const firebaseApp = initializeApp(firebaseConfig);
    return getSdks(firebaseApp);
  }
  return getSdks(getApp());
}


export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './errors';
export * from './error-emitter';
export { useUser } from './provider';
