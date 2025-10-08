
// @ts-nocheck
'use client';
import { ReactNode, useMemo } from 'react';
import { firebaseConfig } from './config';
import { initializeFirebase, FirebaseProvider } from '.';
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
