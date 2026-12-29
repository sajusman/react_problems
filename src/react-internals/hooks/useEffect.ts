import { useRef, type DependencyList, type EffectCallback } from "react";
import { depsEqual } from "./depsEqual";

type EffectSlot = {
  deps: DependencyList | undefined;
  mounted: boolean;
  cleanup: ReturnType<EffectCallback> | void;
  effect: EffectCallback;
  pending: boolean;
};

/**
 * Custom `useEffect` built without calling React's `useEffect`.
 *
 * Handles:
 * - Initial mount execution
 * - Omitted deps (`undefined`): runs after every render
 * - Empty deps (`[]`): runs once after mount
 * - Non-empty deps: runs when any dependency changes under `Object.is`
 * - Running the previous cleanup right before the next effect execution
 * - Scheduling execution after browser paint (`requestAnimationFrame` + macrotask)
 *
 * Limitation by design: without hooking into React's Fiber commit/unmount
 * lifecycle, a pure `useRef` implementation cannot run cleanup automatically
 * when the component unmounts.
 */
export function useEffect(
  effect: EffectCallback,
  deps?: DependencyList,
): void {
  const slot = useRef<EffectSlot | null>(null);

  if (slot.current === null) {
    slot.current = {
      deps: undefined,
      mounted: false,
      cleanup: undefined,
      effect,
      pending: false,
    };
  }

  const state = slot.current;
  state.effect = effect;

  const shouldRun =
    !state.mounted || deps === undefined || !depsEqual(state.deps, deps);

  if (!shouldRun || state.pending) return;

  state.deps = deps ? [...deps] : undefined;
  state.pending = true;

  const flush = () => {
    state.pending = false;
    if (typeof state.cleanup === "function") {
      state.cleanup();
    }
    state.cleanup = state.effect();
    state.mounted = true;
  };

  if (
    typeof window !== "undefined" &&
    typeof window.requestAnimationFrame === "function"
  ) {
    window.requestAnimationFrame(() => window.setTimeout(flush, 0));
  } else {
    queueMicrotask(flush);
  }
}
