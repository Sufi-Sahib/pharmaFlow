'use client';

import { useState, useEffect, useMemo, createContext, useContext, type ReactNode } from 'react';
import { initializeFirebase } from '@/firebase';
import { firebaseConfig } from '@/firebase/config';
import { UserProvider } from '@/firebase/auth/use-user';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';

interface FirebaseContextValue {
  app: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
}

const FirebaseContext = createContext<FirebaseContextValue | undefined>(
  undefined
);

export function FirebaseProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: FirebaseContextValue;
}) {
  return (
    <FirebaseContext.Provider value={value}>
        <UserProvider>{children}</UserProvider>
    </FirebaseContext.Provider>
  );
}

export const useFirebase = () => {
    const context = useContext(FirebaseContext);
    if (context === undefined) {
        throw new Error('useFirebase must be used within a FirebaseProvider');
    }
    return context;
};

export const useAuth = () => {
    const { auth } = useFirebase();
    if (auth === undefined) {
        throw new Error('Firebase Auth is not available. Ensure you are using this hook within a FirebaseProvider.');
    }
    return auth;
}

export function useFirestore() {
    const { firestore } = useFirebase();
    if (firestore === undefined) {
        throw new Error('Firestore is not available. Ensure you are using this hook within a FirebaseProvider.');
    }
    return firestore;
}

export function useFirebaseApp() {
    const { app } = useFirebase();
    if (app === undefined) {
        throw new Error('Firebase App is not available. Ensure you are using this hook within a FirebaseProvider.');
    }
    return app;
}


export default function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const [firebase, setFirebase] = useState<{
    app: FirebaseApp | null;
    auth: Auth | null;
    firestore: Firestore | null;
  }>({ app: null, auth: null, firestore: null });

  useEffect(() => {
    const { app, auth, firestore } = initializeFirebase(firebaseConfig);
    setFirebase({ app, auth, firestore });
  }, []);

  const value = useMemo(
    () => ({ app: firebase.app, auth: firebase.auth, firestore: firebase.firestore }),
    [firebase.app, firebase.auth, firebase.firestore]
  );

  return (
    <FirebaseProvider value={value}>
        {children}
    </FirebaseProvider>
  );
}
