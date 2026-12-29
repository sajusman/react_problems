import { useState } from "react";
import { FaRegFile } from "react-icons/fa6";
import { IoIosFolder, IoIosFolderOpen } from "react-icons/io";

interface FileNode {
  name: string;
}

interface FolderNode {
  name: string;
  files?: FileNode[];
  folders?: FolderNode[];
}

const INITIAL_TREE: FolderNode[] = [
  {
    name: "Movies",
    files: [{ name: "Butterfly Effect" }, { name: "Narcos" }],
    folders: [
      {
        name: "Justice League",
        folders: [
          {
            name: "Christopher Nolan Series",
            files: [{ name: "Batman: The Dark Knight Rises" }],
          },
        ],
        files: [
          { name: "Batman I" },
          { name: "Batman II" },
          { name: "Superman" },
        ],
      },
      {
        name: "Marvel",
        files: [
          { name: "Guardians of the Galaxy II" },
          { name: "Ant-Man" },
          { name: "Black Panther" },
        ],
      },
    ],
  },
  { name: "Home" },
  {
    name: "Documents",
    files: [
      { name: "Degree.pdf" },
      { name: "ID Card.pdf" },
      { name: "Passport Photo.jpg" },
    ],
  },
  { name: "Photos" },
];

function FolderItem({
  node,
  prefix,
  openPaths,
  onToggle,
}: {
  node: FolderNode;
  prefix: string;
  openPaths: Set<string>;
  onToggle: (path: string) => void;
}) {
  const currentPath = `${prefix}/${node.name}`;
  const folders = node.folders ?? [];
  const files = node.files ?? [];
  const hasChildren = folders.length > 0 || files.length > 0;
  const isOpen = openPaths.has(currentPath);

  return (
    <div className="flex flex-col">
      <button
        type="button"
        disabled={!hasChildren}
        onClick={() => onToggle(currentPath)}
        aria-expanded={hasChildren ? isOpen : undefined}
        className={`flex items-center gap-2 rounded-md px-2 py-1 text-left text-sm transition ${
          hasChildren
            ? "cursor-pointer text-zinc-100 hover:bg-zinc-800/80"
            : "cursor-not-allowed text-zinc-500"
        }`}
      >
        {isOpen ? (
          <IoIosFolderOpen className="shrink-0 text-amber-400" />
        ) : (
          <IoIosFolder className="shrink-0 text-amber-400/80" />
        )}
        <span>{node.name}</span>
        {!hasChildren && (
          <span className="font-mono text-[10px] text-zinc-600">(empty)</span>
        )}
      </button>

      {isOpen && hasChildren && (
        <div className="ml-4 flex flex-col gap-0.5 border-l border-zinc-800 pl-3">
          {folders.map((child) => (
            <FolderItem
              key={`${currentPath}/${child.name}`}
              node={child}
              prefix={currentPath}
              openPaths={openPaths}
              onToggle={onToggle}
            />
          ))}
          {files.map((file) => (
            <div
              key={`${currentPath}/${file.name}`}
              className="flex items-center gap-2 px-2 py-1 text-sm text-zinc-400"
            >
              <FaRegFile className="size-3.5 shrink-0 text-zinc-500" />
              <span>{file.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function FileExplorer() {
  const [openPaths, setOpenPaths] = useState<Set<string>>(
    () => new Set(["/Movies"]),
  );

  const handleToggle = (path: string) => {
    setOpenPaths((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  return (
    <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
      <div className="mb-3 flex items-center justify-between border-b border-zinc-800 pb-2">
        <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
          Directory Tree
        </span>
        <button
          type="button"
          onClick={() => setOpenPaths(new Set())}
          className="font-mono text-xs text-zinc-400 transition hover:text-zinc-100"
        >
          Collapse all
        </button>
      </div>
      <div className="flex flex-col gap-0.5">
        {INITIAL_TREE.map((folder) => (
          <FolderItem
            key={folder.name}
            node={folder}
            prefix=""
            openPaths={openPaths}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </div>
  );
}
