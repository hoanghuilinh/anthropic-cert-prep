"use client";

import { useEffect, useReducer, useState } from "react";
import type { Question } from "./types.ts";

/**
 * Tải nội dung đầy đủ của câu hỏi từ tệp tĩnh /data/q/<id> (src/app/data/q/[id]/route.ts).
 * Mỗi câu chỉ tải một lần mỗi phiên; lỗi mạng thì lần sau thử lại.
 */
const pending = new Map<string, Promise<Question>>();
const loaded = new Map<string, Question>();

export function loadQuestion(id: string): Promise<Question> {
  let p = pending.get(id);
  if (!p) {
    p = fetch(`/data/q/${encodeURIComponent(id)}`)
      .then((r) => {
        if (!r.ok) throw new Error(`Không tải được câu ${id} (${r.status})`);
        return r.json() as Promise<Question>;
      })
      .then((q) => {
        loaded.set(id, q);
        return q;
      });
    p.catch(() => pending.delete(id));
    pending.set(id, p);
  }
  return p;
}

export function loadQuestions(ids: readonly string[]): Promise<Question[]> {
  return Promise.all(ids.map(loadQuestion));
}

/** Tải trước (ví dụ các câu kế tiếp) để bấm "Câu tiếp" không phải chờ. */
export function prefetchQuestions(ids: readonly string[]): void {
  for (const id of ids) loadQuestion(id).catch(() => {});
}

/**
 * Nội dung đầy đủ của các câu `ids`. `ready` = đã có đủ; `failed` = lần tải gần nhất lỗi, gọi `retry` để thử lại.
 */
export function useQuestions(ids: readonly string[]) {
  const key = ids.join("|");
  const [, rerender] = useReducer((x: number) => x + 1, 0);
  const [failedKey, setFailedKey] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const list = key ? key.split("|") : [];
    if (list.every((id) => loaded.has(id))) return;
    let alive = true;
    loadQuestions(list).then(
      () => alive && rerender(),
      () => alive && setFailedKey(key),
    );
    return () => {
      alive = false;
    };
  }, [key, attempt]);

  const questions = new Map<string, Question>();
  for (const id of ids) {
    const q = loaded.get(id);
    if (q) questions.set(id, q);
  }
  return {
    questions,
    ready: questions.size === ids.length,
    failed: failedKey === key && questions.size < ids.length,
    retry: () => {
      setFailedKey(null);
      setAttempt((n) => n + 1);
    },
  };
}
