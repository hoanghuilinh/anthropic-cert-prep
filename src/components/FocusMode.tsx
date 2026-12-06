"use client";

import { createContext, useContext, useEffect } from "react";

/** Chế độ tập trung: thu thanh bên về dạng icon khi một trang cần toàn bộ sự chú ý (đang làm bài thi thử). */
export const FocusContext = createContext<(on: boolean) => void>(() => {});

/** Bật chế độ tập trung khi `on` đúng; tắt khi `on` sai hoặc component rời trang. */
export function useFocusMode(on: boolean) {
  const setFocus = useContext(FocusContext);
  useEffect(() => {
    if (!on) return;
    setFocus(true);
    return () => setFocus(false);
  }, [on, setFocus]);
}
