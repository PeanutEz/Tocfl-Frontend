// Khởi tạo Firebase từ biến môi trường (trước đây là src/lib/firebase.ts). Chỉ thư mục lib/db/firebase được import "firebase/*".
import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { makeTimers } from "../timeout";

// Giá trị lấy từ .env.local (danh sách biến xem .env.example). Next.js chỉ nhúng biến NEXT_PUBLIC_* khi được
// gọi đúng tên đầy đủ, nên không thể đọc động qua process.env[key].
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId,
);

let app: FirebaseApp | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (!isFirebaseConfigured) {
    throw new Error("Thiếu cấu hình Firebase. Hãy tạo .env.local với các biến NEXT_PUBLIC_FIREBASE_*.");
  }
  if (!app) app = getApps()[0] ?? initializeApp(firebaseConfig);
  return app;
}

export function firebaseAuth(): Auth {
  return getAuth(getFirebaseApp());
}

/** Firestore lite import động (không vào bundle đầu trang), nhớ lại sau lần nạp đầu. */
type FirestoreLite = typeof import("firebase/firestore/lite");
let lite: FirestoreLite | null = null;

export async function loadFirestore(): Promise<FirestoreLite> {
  lite ??= await import("firebase/firestore/lite");
  return lite;
}

/** Bản đã nạp (sau loadFirestore()), hoặc null. */
export const loadedFirestore = (): FirestoreLite | null => lite;

/** Mọi lượt đọc / ghi Firestore bọc bằng timedRead / timedWrite (20 giây). */
export const { timedRead, timedWrite } = makeTimers("Firebase");
