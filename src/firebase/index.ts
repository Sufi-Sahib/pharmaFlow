
// @ts-nocheck
'use client';
import { getAnalytics } from 'firebase/analytics';
import {
  FirebaseApp,
  getApp,
  getApps,
  initializeApp,
  deleteApp,
} from 'firebase/app';
import { Auth, getAuth, connectAuthEmulator } from 'firebase/auth';
import {
  Firestore,
  getFirestore,
  connectFirestoreEmulator,
} from 'firebase/firestore';

import { firebaseConfig } from './config';
import {
  FirebaseProvider,
  FirebaseClientProvider,
  useFirebase,
  useFirebaseApp,
  useFirestore,
  useAuth,
} from './provider';
import { useUser } from './auth/use-user';

export function initializeFirebase(
  config: Record<string, any>
): {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
} {
  const isServer = typeof window === 'undefined';
  const appName = `[${isServer ? 'server' : 'client'}]`;

  const apps = getApps();
  const existingApp = apps.find((app) => app.name === appName);
  let app: FirebaseApp;

  if (existingApp) {
    app = existingApp;
  } else {
    app = initializeApp(
      {
        ...config,
      },
      appName
    );
  }

  const auth = getAuth(app);
  const firestore = getFirestore(app);

  if (process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATOR) {
    // Check if the emulators are already running
    // to avoid re-initialization on hot reloads.
    if (!auth.config.emulator) {
      connectAuthEmulator(auth, 'http://127.0.0.1:9099', {
        disableWarnings: true,
      });
    }

    // @ts-ignore
    if (!firestore._settings.host) {
      connectFirestoreEmulator(firestore, '127.0.0.1', 8080);
    }
  }

  return { app, auth, firestore };
}

export {
  FirebaseProvider,
  FirebaseClientProvider,
  useFirebase,
  useFirebaseApp,
  useFirestore,
  useAuth,
  useUser,
};
