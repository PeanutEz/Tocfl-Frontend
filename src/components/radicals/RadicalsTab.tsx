"use client";

import type { RadicalItem } from "@/types";
import { ErrorBlock, LoadingBlock } from "@/components/ui";
import { RadicalsModule } from "./RadicalsModule";

/** Tab "214 Bộ thủ": tải public/data/radicals.json rồi hiện danh sách, kiểm tra nhanh và ô luyện viết. */
export default function RadicalsTab({
  state,
  openId,
  onOpened,
}: {
  state: { data: RadicalItem[] | null; error: Error | null };
  /** Mở sẵn chi tiết một bộ thủ (vd từ link ?tab=radicals&r=162). */
  openId: number | null;
  onOpened: () => void;
}) {
  if (state.error) return <ErrorBlock message="Không tải được dữ liệu bộ thủ. Vui lòng tải lại trang." />;
  if (!state.data) return <LoadingBlock label="Đang tải 214 bộ thủ…" />;
  return <RadicalsModule radicals={state.data} externalSelectedId={openId} onClearExternal={onOpened} />;
}
