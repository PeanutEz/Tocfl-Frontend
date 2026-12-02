"use client";

import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";

type Props = {
  /** Vị trí trong lưới, dùng để các ô cùng hàng hiện so le */
  index: number;
  /** Số cột (ước lượng) của lưới */
  cols?: number;
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
};

/**
 * Bọc một ô trong lưới thẻ: hiện dần khi cuộn tới (class `.reveal` trong globals.css).
 * Bọc bên ngoài thẻ `.lift-card` chứ không gắn chung, để transition của hai hiệu ứng không đè nhau.
 */
export default function Reveal({ index, cols = 3, as = "div", className = "", children }: Props) {
  const ref = useReveal<HTMLDivElement & HTMLLIElement>();
  const Tag = as;
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--reveal-delay": `${(index % cols) * 40}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
