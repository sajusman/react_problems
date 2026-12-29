import { useState, type FormEvent } from "react";

interface TreeNode {
  left: TreeNode | null;
  right: TreeNode | null;
  value: number;
}

const PRESET_VALUES = [50, 30, 70, 20, 40, 60, 80];

function createNode(value: number): TreeNode {
  return { left: null, right: null, value };
}

function insertValue(node: TreeNode | null, value: number): TreeNode {
  if (node === null) return createNode(value);
  if (value <= node.value) {
    return { ...node, left: insertValue(node.left, value) };
  }
  return { ...node, right: insertValue(node.right, value) };
}

function TreeBranch({ node }: { node: TreeNode | null }) {
  if (node === null) return null;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex size-10 items-center justify-center rounded-full border border-zinc-600 bg-zinc-100 font-mono text-xs font-semibold text-zinc-950 shadow-sm">
        {node.value}
      </div>
      {(node.left || node.right) && (
        <div className="flex items-start justify-center gap-6">
          <div className="flex justify-center">
            {node.left ? (
              <TreeBranch node={node.left} />
            ) : (
              <div className="w-10" aria-hidden="true" />
            )}
          </div>
          <div className="flex justify-center">
            {node.right ? (
              <TreeBranch node={node.right} />
            ) : (
              <div className="w-10" aria-hidden="true" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function BinarySearchTree() {
  const [root, setRoot] = useState<TreeNode | null>(() =>
    PRESET_VALUES.reduce<TreeNode | null>(
      (acc, value) => insertValue(acc, value),
      null,
    ),
  );
  const [input, setInput] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = Number.parseFloat(input);
    if (Number.isNaN(parsed)) return;
    setRoot((prev) => insertValue(prev, parsed));
    setInput("");
  };

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-8">
      <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
        <input
          type="number"
          step="any"
          placeholder="Insert number..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="h-9 w-44 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
        />
        <button
          type="submit"
          className="h-9 rounded-lg bg-zinc-100 px-3.5 text-xs font-medium text-zinc-950 transition hover:bg-zinc-200"
        >
          Insert
        </button>
        <button
          type="button"
          onClick={() => setRoot(null)}
          className="h-9 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-xs text-zinc-300 transition hover:bg-zinc-800"
        >
          Clear
        </button>
      </form>

      <div className="flex min-h-56 w-full items-center justify-center overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
        {root ? (
          <TreeBranch node={root} />
        ) : (
          <p className="font-mono text-xs text-zinc-500">
            Tree is empty. Insert a number above to build nodes.
          </p>
        )}
      </div>
    </div>
  );
}
