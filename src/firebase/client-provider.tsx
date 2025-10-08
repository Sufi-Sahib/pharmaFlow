
// @ts-nocheck
'use client';
import { ReactNode, useMemo } from 'react';
import { firebaseConfig } from './config';
import { initializeFirebase, FirebaseProvider, useUser } from '.';
import { useFirebaseClient } from './provider';
import { UserProvider } from './auth/use-user';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export default function FirebaseClientProvider({
  children,
}: FirebaseClientProviderProps) {
  const { isFirebaseInitialized, setIsFirebaseInitialized } =
    useFirebaseClient();

  const { app, auth, firestore } = useMemo(() => {
    // This check is to prevent Firebase from being initialized on the server.
    if (typeof window === 'undefined') {
      return { app: null, auth: null, firestore: null };
    }
    const instances = initializeFirebase(firebaseConfig);
    if (!isFirebaseInitialized) {
      setIsFirebaseInitialized(true);
    }
    return instances;
  }, [isFirebaseInitialized, setIsFirebaseInitialized]);

  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      <UserProvider>{children}</UserProvider>
    </FirebaseProvider>
  );
}
