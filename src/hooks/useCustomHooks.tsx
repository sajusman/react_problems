import { useRef, DependencyList, EffectCallback } from "react";

function depsEqual(
  a: DependencyList | undefined,
  b: DependencyList | undefined,
): boolean {
  if (a === b) return true;
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (!Object.is(a[i], b[i])) return false;
  }
  return true;
}

export function useMemo<T>(factory: () => T, deps: DependencyList): T {
  const slot = useRef<{ deps: DependencyList; value: T } | null>(null);
  if (slot.current === null || !depsEqual(slot.current.deps, deps)) {
    slot.current = { deps, value: factory() };
  }
  return slot.current.value;
}

export function useCallback<T extends (...args: never[]) => unknown>(
  fn: T,
  deps: DependencyList,
): T {
  return useMemo(() => fn, deps);
}

type EffectSlot = {
  deps: DependencyList | undefined;
  mounted: boolean;
  cleanup: ReturnType<EffectCallback> | void;
  effect: EffectCallback;
  pending: boolean;
};

export function useEffect(effect: EffectCallback, deps?: DependencyList): void {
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

  const shouldRun = !state.mounted || !depsEqual(state.deps, deps);
  if (!shouldRun || state.pending) return;

  state.deps = deps;
  state.pending = true;

  const run = () => {
    state.pending = false;
    if (typeof state.cleanup === "function") state.cleanup();
    state.cleanup = state.effect();
    state.mounted = true;
  };

  if (
    typeof window !== "undefined" &&
    typeof window.requestAnimationFrame === "function"
  ) {
    window.requestAnimationFrame(() => window.setTimeout(run, 0));
  } else {
    queueMicrotask(run);
  }
}
