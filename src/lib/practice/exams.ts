import type { Exam } from "@/types/exam";
import { asset } from "@/lib/data";

export { asset };

const cache = new Map<string, Promise<Exam>>();

/** Tải public/data/exams/<id>.json (có cache); lỗi thì cho phép thử lại ở lần gọi sau. */
export function loadExam(id: string): Promise<Exam> {
  let request = cache.get(id);
  if (!request) {
    request = fetch(asset(`data/exams/${id}.json`)).then((res) => {
      if (!res.ok) throw new Error(`Không tải được đề ${id} (${res.status})`);
      return res.json() as Promise<Exam>;
    });
    request.catch(() => cache.delete(id));
    cache.set(id, request);
  }
  return request;
}

/** Dừng mọi file nghe đang phát, dùng khi chuyển tab / đổi đề. */
export function pauseAllAudio(): void {
  if (typeof document === "undefined") return;
  document.querySelectorAll("audio").forEach((a) => a.pause());
}
