
// @ts-nocheck
'use client';
import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import {
  createContext,
  useContext,
  useMemo,
  ReactNode,
  useState,
} from 'react';

// Define the shape of the context value
interface FirebaseContextValue {
  app: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
}

// Create the context
const FirebaseContext = createContext<FirebaseContextValue | undefined>(
  undefined
);

// Define the props for the provider component
interface FirebaseProviderProps {
  children: ReactNode;
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

// Create the provider component
export function FirebaseProvider({
  children,
  app,
  auth,
  firestore,
}: FirebaseProviderProps) {
  const value = useMemo(
    () => ({ app, auth, firestore }),
    [app, auth, firestore]
  );

  return (
    <FirebaseContext.Provider value={value}>
      {children}
    </FirebaseContext.Provider>
  );
}

// Custom hook to use the Firebase context
export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}

export function useFirebaseApp() {
  const { app } = useFirebase();
  if (!app) {
    throw new Error(
      'Firebase app is not available. Ensure you are using this hook within a FirebaseProvider.'
    );
  }
  return app;
}

export function useFirestore() {
  const { firestore } = useFirebase();
  if (!firestore) {
    throw new Error(
      'Firestore is not available. Ensure you are using this hook within a FirebaseProvider.'
    );
  }
  return firestore;
}

export function useAuth() {
  const { auth } = useFirebase();
  if (!auth) {
    throw new Error(
      'Firebase Auth is not available. Ensure you are using this hook within a FirebaseProvider.'
    );
  }
  return auth;
}

// Define the shape of the client context value
interface FirebaseClientContextValue {
  isFirebaseInitialized: boolean;
  setIsFirebaseInitialized: (value: boolean) => void;
}

// Create the client context
const FirebaseClientContext = createContext<
  FirebaseClientContextValue | undefined
>(undefined);

// Define the props for the client provider component
interface FirebaseClientProviderProps {
  children: ReactNode;
}

// Create the client provider component
export function FirebaseClientProvider({
  children,
}: FirebaseClientProviderProps) {
  const [isFirebaseInitialized, setIsFirebaseInitialized] =
    useState<boolean>(false);

  const value = useMemo(
    () => ({
      isFirebaseInitialized,
      setIsFirebaseInitialized,
    }),
    [isFirebaseInitialized]
  );

  return (
    // @ts-ignore
    <FirebaseClientContext.Provider value={value}>
      {children}
    </FirebaseClientContext.Provider>
  );
}

export function useFirebaseClient() {
  const context = useContext(FirebaseClientContext);
  if (context === undefined) {
    throw new Error(
      'useFirebaseClient must be used within a FirebaseClientProvider'
    );
  }
  return context;
}
