import { useRef, type DependencyList } from "react";
import { depsEqual } from "./depsEqual";

/**
 * Custom `useCallback` built directly on `useRef`.
 * Preserves the exact same function reference across renders until a dependency
 * changes under `Object.is`.
 */
export function useCallback<T extends (...args: never[]) => unknown>(
  fn: T,
  deps: DependencyList,
): T {
  const slot = useRef<{ deps: DependencyList; fn: T } | null>(null);

  if (slot.current === null || !depsEqual(slot.current.deps, deps)) {
    slot.current = {
      deps: [...deps],
      fn,
    };
  }

  return slot.current.fn;
}
