import { useCallback, useEffect, useRef, useState } from "react";

/** 与 localStorage 同步的 state（与旧版单文件工作台共用 key，保证数据延续） */
export function useLocalStorage<T>(key: string, initial: T | ((prev: T | null) => T)) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      const prev = raw !== null ? (JSON.parse(raw) as T) : null;
      return typeof initial === "function" ? (initial as (p: T | null) => T)(prev) : prev ?? initial;
    } catch {
      return typeof initial === "function" ? (initial as (p: T | null) => T)(null) : initial;
    }
  });
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* 忽略写入失败 */
    }
  }, [key, value]);

  const reset = useCallback(() => {
    setValue(typeof initial === "function" ? (initial as (p: T | null) => T)(null) : initial);
  }, [initial]);
  return [value, setValue, reset] as const;
}
