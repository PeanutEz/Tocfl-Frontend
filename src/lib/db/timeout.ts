// Firestore lite và supabase-js đều không có giới hạn thời gian: mạng treo thì Promise chờ mãi.
// Mọi lượt đọc / ghi trong lớp db phải đi qua timedRead / timedWrite.

export const TIMEOUT_MS = 20_000;

export class DbTimeout extends Error {}

function withTimeout<T>(run: PromiseLike<T>, message: string, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const limit = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new DbTimeout(message)), ms);
  });
  return Promise.race([Promise.resolve(run), limit]).finally(() => clearTimeout(timer));
}

/** Cặp hàm đọc / ghi có giới hạn thời gian, câu báo mang tên nhà cung cấp ("Firebase", "Supabase"). */
export function makeTimers(label: string) {
  return {
    timedRead: <T>(run: PromiseLike<T>, ms = TIMEOUT_MS) => withTimeout(run, `${label} không phản hồi. Kiểm tra mạng rồi thử lại.`, ms),
    /** Ghi quá giờ không có nghĩa là chưa ghi: yêu cầu có thể đã tới máy chủ. */
    timedWrite: <T>(run: PromiseLike<T>, ms = TIMEOUT_MS) =>
      withTimeout(run, `${label} không phản hồi nên chưa rõ đã lưu hay chưa. Bấm Tải lại để kiểm tra.`, ms),
  };
}
