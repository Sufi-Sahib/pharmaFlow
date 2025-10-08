'use client';
import { ReactNode, useState, useEffect } from 'react';
import { firebaseConfig } from './config';
import { initializeFirebase, FirebaseProvider } from '.';
import { UserProvider } from './auth/use-user';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export default function FirebaseClientProvider({
  children,
}: FirebaseClientProviderProps) {
  const [firebase, setFirebase] = useState<{
    app: FirebaseApp | null;
    auth: Auth | null;
    firestore: Firestore | null;
  }>({ app: null, auth: null, firestore: null });

  useEffect(() => {
    // Firebase should only be initialized on the client.
    if (typeof window !== 'undefined') {
      const { app, auth, firestore } = initializeFirebase(firebaseConfig);
      setFirebase({ app, auth, firestore });
    }
  }, []);

  return (
    <FirebaseProvider
      app={firebase.app}
      auth={firebase.auth}
      firestore={firebase.firestore}
    >
      <UserProvider>{children}</UserProvider>
    </FirebaseProvider>
  );
}
