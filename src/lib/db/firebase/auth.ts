// Đăng nhập bằng Firebase Authentication.
import { FirebaseError } from "firebase/app";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import type { AuthService, SessionUser } from "../types";
import { firebaseAuth, isFirebaseConfigured } from "./client";

const GONE = new Set(["auth/user-token-expired", "auth/user-disabled", "auth/user-not-found", "auth/invalid-user-token"]);

const toSession = (u: User): SessionUser => ({
  uid: u.uid,
  email: u.email,
  displayName: u.displayName,
  createdAt: u.metadata.creationTime ?? null,
});

export const firebaseAuthService: AuthService = {
  configured: isFirebaseConfigured,
  envHint: "NEXT_PUBLIC_FIREBASE_*",

  onUserChanged(cb) {
    return onAuthStateChanged(firebaseAuth(), (u) => cb(u ? toSession(u) : null));
  },

  currentUser() {
    const u = firebaseAuth().currentUser;
    return u ? toSession(u) : null;
  },

  async signIn(email, password) {
    await signInWithEmailAndPassword(firebaseAuth(), email, password);
  },

  async signOut() {
    await signOut(firebaseAuth());
  },

  async isSessionGone(user) {
    const u = firebaseAuth().currentUser;
    if (!u || u.uid !== user.uid) return false; // đã đổi phiên: onUserChanged lo
    try {
      await u.reload();
      return false;
    } catch (e) {
      return e instanceof FirebaseError && GONE.has(e.code); // lỗi mạng: giữ nguyên phiên
    }
  },

  async getIdToken() {
    const u = firebaseAuth().currentUser;
    return u ? u.getIdToken() : null;
  },
};
