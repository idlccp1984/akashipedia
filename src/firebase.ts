import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  initializeFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { UserSettings } from './types';

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(
  app,
  { experimentalForceLongPolling: true },
  firebaseConfig.firestoreDatabaseId
);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export async function signInWithGoogle() {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function signOutAccount() {
  await signOut(auth);
}

const VALID_THEMES = new Set(['light', 'dark', 'system']);
const VALID_FONTS = new Set(['default', 'sans', 'serif', 'kai', 'mono']);
const VALID_SIZES = new Set(['sm', 'base', 'lg', 'xl']);
const VALID_LINE_HEIGHTS = new Set(['compact', 'normal', 'relaxed']);

function sanitizeSettingsPayload(settings: UserSettings): UserSettings {
  return {
    themeMode: VALID_THEMES.has(settings.themeMode) ? settings.themeMode : 'system',
    monochrome: Boolean(settings.monochrome),
    fontFamily: VALID_FONTS.has(settings.fontFamily) ? settings.fontFamily : 'default',
    fontSize: VALID_SIZES.has(settings.fontSize) ? settings.fontSize : 'base',
    lineHeight: VALID_LINE_HEIGHTS.has(settings.lineHeight) ? settings.lineHeight : 'normal',
    hideFootnotes: Boolean(settings.hideFootnotes),
    plainLinks: Boolean(settings.plainLinks),
  };
}

export async function syncUserProfile(user: User): Promise<void> {
  if (!user.uid || !user.email || !user.emailVerified) return;
  const profilePath = `users/${user.uid}/private/profile`;
  const ref = doc(db, 'users', user.uid, 'private', 'profile');

  const safeDisplayName = (user.displayName || user.email.split('@')[0] || '使用者').slice(0, 120);
  const safeEmail = user.email.slice(0, 254);
  const safePhoto = user.photoURL ? user.photoURL.slice(0, 512) : undefined;

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const createPayload: Record<string, unknown> = {
        uid: user.uid,
        displayName: safeDisplayName,
        email: safeEmail,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (safePhoto) createPayload.photoURL = safePhoto;
      await setDoc(ref, createPayload);
    } else {
      const updatePayload: Record<string, unknown> = {
        displayName: safeDisplayName,
        email: safeEmail,
        updatedAt: serverTimestamp(),
      };
      if (safePhoto) updatePayload.photoURL = safePhoto;
      await updateDoc(ref, updatePayload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, profilePath);
  }
}

export async function fetchUserDisplaySettings(uid: string): Promise<Partial<UserSettings> | null> {
  const prefPath = `users/${uid}/preferences/display`;
  const ref = doc(db, 'users', uid, 'preferences', 'display');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data();
    return sanitizeSettingsPayload({
      themeMode: data.themeMode,
      monochrome: data.monochrome,
      fontFamily: data.fontFamily,
      fontSize: data.fontSize,
      lineHeight: data.lineHeight,
      hideFootnotes: data.hideFootnotes,
      plainLinks: data.plainLinks,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, prefPath);
  }
}

export async function saveUserDisplaySettings(uid: string, settings: UserSettings): Promise<void> {
  const prefPath = `users/${uid}/preferences/display`;
  const ref = doc(db, 'users', uid, 'preferences', 'display');
  const clean = sanitizeSettingsPayload(settings);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid,
        ...clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...clean,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, prefPath);
  }
}
