import { Injectable } from '@angular/core';
import { FirebaseError } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  UserCredential,
} from 'firebase/auth';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { firebaseConfig } from './firebase-config.generated';

const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

@Injectable({ providedIn: 'root' })
export class FirebaseAuth {
  private readonly auth = getAuth(firebaseApp);
  private readonly googleProvider = new GoogleAuthProvider();

  signInWithGoogle(): Promise<UserCredential> {
    return signInWithPopup(this.auth, this.googleProvider);
  }

  async getIdToken(): Promise<string | null> {
    await this.auth.authStateReady();
    return this.auth.currentUser?.getIdToken() ?? null;
  }
}

export function getFirebaseAuthErrorKey(error: unknown): string {
  if (!(error instanceof FirebaseError)) {
    return 'auth.googleSignInError';
  }

  switch (error.code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'auth.googleSignInCancelled';
    case 'auth/unauthorized-domain':
      return 'auth.googleDomainNotAuthorized';
    case 'auth/operation-not-allowed':
      return 'auth.googleProviderNotEnabled';
    case 'auth/popup-blocked':
      return 'auth.googlePopupBlocked';
    default:
      return 'auth.googleSignInError';
  }
}
