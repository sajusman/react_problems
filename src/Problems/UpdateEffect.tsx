import { useState } from "react";
import { customHooks } from "../hooks";

export const UpdateEffect = () => {
  const [customCount, setCustomCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);

  const incCustom = customHooks.useCallback(
    () => setCustomCount((p) => p + 1),
    [],
  );
  const incOther = customHooks.useCallback(
    () => setOtherCount((p) => p + 1),
    [],
  );

  const doubledCustom = customHooks.useMemo(() => {
    console.log("[customUseMemo] recompute for", customCount);
    return customCount * 2;
  }, [customCount]);

  customHooks.useEffect(() => {
    console.log("[customUseEffect] ran, customCount =", customCount);
    return () => {
      console.log("[customUseEffect] cleanup, customCount =", customCount);
    };
  }, [customCount]);

  return (
    <div className="flex flex-col gap-2 items-center justify-center">
      <p>Custom counter: {customCount}</p>
      <p>Custom counter doubled (useMemo): {doubledCustom}</p>
      <button onClick={incCustom}>increment custom</button>

      <p>Other counter (re-renders without re-running effect): {otherCount}</p>
      <button onClick={incOther}>increment other</button>
    </div>
  );
};
