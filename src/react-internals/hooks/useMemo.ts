import { useRef, type DependencyList } from "react";
import { depsEqual } from "./depsEqual";

/**
 * Custom `useMemo` built purely on `useRef`.
 * Stores the previous dependency list and computed value in a ref slot and
 * recomputes synchronously during render only when a dependency changes.
 */
export function useMemo<T>(factory: () => T, deps: DependencyList): T {
  const slot = useRef<{ deps: DependencyList; value: T } | null>(null);

  if (slot.current === null || !depsEqual(slot.current.deps, deps)) {
    slot.current = {
      deps: [...deps],
      value: factory(),
    };
  }

  return slot.current.value;
}
