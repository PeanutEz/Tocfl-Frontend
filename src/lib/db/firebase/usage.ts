// UsageStats_TOCFL/{email} trên Firestore: setDoc merge + increment() lồng nhau, chỉ đụng đúng tab / tháng có mặt.
import type { UsageCounts, UsageRepository } from "../types";
import { getFirebaseApp, loadedFirestore, loadFirestore, timedWrite } from "./client";

export const USAGE_COLLECTION = "UsageStats_TOCFL";

export const firebaseUsage: UsageRepository = {
  async prepare() {
    await loadFirestore();
  },

  async increment(email, month, counts) {
    // Đã nạp ở prepare(): gọi setDoc ngay, không có await trước đó
    const { doc, getFirestore, increment, setDoc } = loadedFirestore() ?? (await loadFirestore());
    // Cùng dạng cho số tổng và từng tháng: chỉ có trường > 0, mỗi trường là increment()
    const asIncrements = (c: UsageCounts) => {
      const tabs = Object.fromEntries(Object.entries(c.tabs).flatMap(([id, n]) => (n ? [[id, increment(n)]] : [])));
      return {
        ...(c.logins ? { logins: increment(c.logins) } : {}),
        ...(Object.keys(tabs).length ? { tabs } : {}),
      };
    };
    await timedWrite(
      setDoc(
        doc(getFirestore(getFirebaseApp()), USAGE_COLLECTION, email),
        { email, ...asIncrements(counts), months: { [month]: asIncrements(counts) }, lastMonth: month },
        { merge: true },
      ),
    );
  },
};
