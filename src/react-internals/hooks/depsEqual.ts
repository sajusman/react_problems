import type { DependencyList } from "react";

/**
 * Shallow dependency comparison matching React's internal `areHookInputsEqual`.
 * Uses `Object.is` so `NaN === NaN` is true and `+0` vs `-0` are distinguished.
 */
export function depsEqual(
  prevDeps: DependencyList | undefined,
  nextDeps: DependencyList | undefined,
): boolean {
  if (!prevDeps || !nextDeps || prevDeps.length !== nextDeps.length) {
    return false;
  }
  for (let i = 0; i < prevDeps.length; i++) {
    if (!Object.is(prevDeps[i], nextDeps[i])) {
      return false;
    }
  }
  return true;
}
