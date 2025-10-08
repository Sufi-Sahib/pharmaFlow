
'use client';
import { ReactNode, useMemo } from 'react';
import { firebaseConfig } from './config';
import { initializeFirebase, FirebaseProvider } from '.';
import { UserProvider } from './auth/use-user';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export default function FirebaseClientProvider({
  children,
}: FirebaseClientProviderProps) {
  const { app, auth, firestore } = useMemo(() => {
    if (typeof window === 'undefined') {
      return { app: null, auth: null, firestore: null };
    }
    return initializeFirebase(firebaseConfig);
  }, []);

  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      <UserProvider>{children}</UserProvider>
    </FirebaseProvider>
  );
}
