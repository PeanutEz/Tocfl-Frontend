// Hồ sơ (AdminAccounts_TOCFL/{email}) và dấu chặn (UserControl_TOCFL/{email}) trên Firestore: site chỉ đọc document của chính mình.
import type { UsersRepository } from "../types";
import { getFirebaseApp, loadFirestore, timedRead } from "./client";

export const ACCOUNT_COLLECTION = "AdminAccounts_TOCFL";
export const CONTROL_COLLECTION = "UserControl_TOCFL";

async function read(collection: string, email: string): Promise<Record<string, unknown> | null> {
  const { doc, getDoc, getFirestore, Timestamp } = await loadFirestore();
  const data = (await timedRead(getDoc(doc(getFirestore(getFirebaseApp()), collection, email)))).data();
  if (!data) return null;
  // Timestamp ở tầng đầu thành Date
  return Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v instanceof Timestamp ? v.toDate() : v]));
}

export const firebaseUsers: UsersRepository = {
  getProfile: (email) => read(ACCOUNT_COLLECTION, email),
  getControl: (email) => read(CONTROL_COLLECTION, email),
};
