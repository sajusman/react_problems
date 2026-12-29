import { useRef, useState } from "react";
import { customHooks } from "./hooks";

type LogEntry = {
  id: number;
  source: "useMemo" | "useEffect" | "cleanup";
  message: string;
};

export function CustomHooksDemo() {
  const [trackedCount, setTrackedCount] = useState(0);
  const [unrelatedCount, setUnrelatedCount] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const nextId = useRef(1);
  const memoComputeCount = useRef(0);

  const appendLog = customHooks.useCallback(
    (source: LogEntry["source"], message: string) => {
      const id = nextId.current++;
      setLogs((prev) => [{ id, source, message }, ...prev].slice(0, 12));
    },
    [],
  );

  const incrementTracked = customHooks.useCallback(
    () => setTrackedCount((prev) => prev + 1),
    [],
  );

  const incrementUnrelated = customHooks.useCallback(
    () => setUnrelatedCount((prev) => prev + 1),
    [],
  );

  const doubledTracked = customHooks.useMemo(() => {
    memoComputeCount.current += 1;
    return trackedCount * 2;
  }, [trackedCount]);

  customHooks.useEffect(() => {
    appendLog("useEffect", `Ran effect for trackedCount = ${trackedCount}`);
    return () => {
      appendLog("cleanup", `Cleaned up previous effect (trackedCount = ${trackedCount})`);
    };
  }, [trackedCount]);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Tracked Dependency
            </p>
            <p className="text-2xl font-semibold tabular-nums text-zinc-100">
              {trackedCount}
            </p>
            <p className="text-xs text-zinc-400">
              Doubled (custom useMemo):{" "}
              <span className="font-mono text-emerald-400">{doubledTracked}</span>
              {" · "}computes:{" "}
              <span className="font-mono text-zinc-200">
                {memoComputeCount.current}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={incrementTracked}
            className="rounded-lg bg-zinc-100 px-3 py-2 text-xs font-medium text-zinc-950 transition hover:bg-zinc-200"
          >
            Increment tracked (re-runs effect & memo)
          </button>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Unrelated State
            </p>
            <p className="text-2xl font-semibold tabular-nums text-zinc-100">
              {unrelatedCount}
            </p>
            <p className="text-xs text-zinc-400">
              Forces a component re-render without changing trackedCount. Effect
              and memo both bail out.
            </p>
          </div>
          <button
            type="button"
            onClick={incrementUnrelated}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-medium text-zinc-100 transition hover:bg-zinc-700"
          >
            Increment unrelated (no effect run)
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
          <span className="font-mono text-xs text-zinc-400">
            Execution Log (newest first)
          </span>
          <button
            type="button"
            onClick={() => setLogs([])}
            className="font-mono text-xs text-zinc-400 transition hover:text-zinc-100"
          >
            Clear
          </button>
        </div>
        <div className="max-h-56 divide-y divide-zinc-900 overflow-y-auto font-mono text-xs">
          {logs.length === 0 ? (
            <p className="px-4 py-6 text-center text-zinc-500">
              Click either button above to inspect custom hook lifecycles.
            </p>
          ) : (
            logs.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center gap-3 px-4 py-2"
              >
                <span
                  className={
                    entry.source === "cleanup"
                      ? "rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-300"
                      : "rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] text-emerald-300"
                  }
                >
                  {entry.source}
                </span>
                <span className="text-zinc-300">{entry.message}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
