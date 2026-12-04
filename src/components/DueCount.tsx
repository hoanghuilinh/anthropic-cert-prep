"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readJSON } from "@/lib/kv.ts";
import { backfillFromAttempts, cardSrs, getItems, onReviewChange, summarize } from "@/lib/review.ts";

/** Số câu Ôn câu sai đến hạn hôm nay của một chứng chỉ (mặc định CCAO-F). */
function useDueCount(prefix: string) {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    backfillFromAttempts(readJSON("attempts", []));
    const update = () => setCount(summarize(getItems(prefix)).due.length);
    update();
    // Câu có thể đến hạn khi qua nửa đêm: kiểm tra lại mỗi phút.
    const t = setInterval(update, 60_000);
    const off = onReviewChange(update);
    return () => {
      clearInterval(t);
      off();
    };
  }, [prefix]);
  return count;
}

/** Liên kết trên thanh điều hướng, kèm huy hiệu số câu đến hạn. */
export function ReviewNavLink({ cert = "ccao-f" }: { cert?: string }) {
  const count = useDueCount(cert + "-");
  return (
    <Link href={`/review/${cert}`} className="nav-link">
      Ôn câu sai
      {count ? (
        <span className="nav-badge" aria-label={`${count} câu đến hạn`}>
          {count}
        </span>
      ) : null}
    </Link>
  );
}

/** Dòng trạng thái trên thẻ "Ôn câu sai" ở trang chủ. */
export function DueLine({ cert = "ccao-f" }: { cert?: string }) {
  const count = useDueCount(cert + "-");
  if (count === null) return <em>CCAO-F →</em>;
  return <em>{count > 0 ? `${count} câu đến hạn hôm nay →` : "Không có câu đến hạn →"}</em>;
}

/** Số thẻ flashcard đến hạn hôm nay (không tính thẻ chưa học). */
function useCardDueCount(cert: string) {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setCount(summarize(cardSrs.items(cert + ":")).due.length);
    update();
    const t = setInterval(update, 60_000);
    const off = cardSrs.onChange(update);
    return () => {
      clearInterval(t);
      off();
    };
  }, [cert]);
  return count;
}

export function FlashcardNavLink({ cert = "ccao-f" }: { cert?: string }) {
  const count = useCardDueCount(cert);
  return (
    <Link href={`/flashcards/${cert}`} className="nav-link">
      Flashcard
      {count ? (
        <span className="nav-badge" aria-label={`${count} thẻ đến hạn`}>
          {count}
        </span>
      ) : null}
    </Link>
  );
}

export function CardDueLine({ cert = "ccao-f" }: { cert?: string }) {
  const count = useCardDueCount(cert);
  if (count === null) return <em>CCAO-F →</em>;
  return <em>{count > 0 ? `${count} thẻ đến hạn hôm nay →` : "Không có thẻ đến hạn →"}</em>;
}
