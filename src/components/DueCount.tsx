"use client";

import { useEffect, useState } from "react";
import { readJSON } from "@/lib/kv.ts";
import { backfillFromAttempts, getItems, onReviewChange, summarize } from "@/lib/review.ts";

/** Số câu Ôn câu sai đến hạn hôm nay của một chứng chỉ (mặc định CCAO-F). */
export function useDueCount(cert = "ccao-f") {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    backfillFromAttempts(readJSON("attempts", []));
    const update = () => setCount(summarize(getItems(cert + "-")).due.length);
    update();
    // Câu có thể đến hạn khi qua nửa đêm: kiểm tra lại mỗi phút.
    const t = setInterval(update, 60_000);
    const off = onReviewChange(update);
    return () => {
      clearInterval(t);
      off();
    };
  }, [cert]);
  return count;
}

/** Dòng trạng thái trên thẻ "Ôn câu sai" ở trang chủ. */
export function DueLine({ cert = "ccao-f" }: { cert?: string }) {
  const count = useDueCount(cert);
  if (count === null) return <>CCAO-F</>;
  return <>{count > 0 ? `${count} câu đến hạn hôm nay` : "Không có câu đến hạn"}</>;
}
