import type { DependencyList } from "react";
import { useMemo } from "./useMemo";

/**
 * Custom `useCallback` is a thin wrapper over `useMemo` that memoizes the
 * function reference itself instead of calling it.
 */
export function useCallback<T extends (...args: never[]) => unknown>(
  fn: T,
  deps: DependencyList,
): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => fn, deps);
}
