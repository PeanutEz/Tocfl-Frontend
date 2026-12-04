// Bản Firebase (mặc định): Authentication + Firestore lite. Chỉ thư mục này được import "firebase/*".
import { FirebaseError } from "firebase/app";
import type { Db } from "../types";
import { firebaseAuthService } from "./auth";
import { firebaseUsage } from "./usage";
import { firebaseUsers } from "./users";

export const firebaseDb: Db = {
  provider: "firebase",
  label: "Firebase",
  rulesLabel: "Firestore Rules",
  auth: firebaseAuthService,
  users: firebaseUsers,
  usage: firebaseUsage,
  errorCode: (e) => (e instanceof FirebaseError ? e.code : ""),
};
