"use client";

import { useFileStore } from "@/lib/store/useFileStore";
import { FileCode2, FileJson, FileType, Folder } from "lucide-react";
import clsx from "clsx";

export function FileExplorer() {
  const files = useFileStore((state) => state.files);
  const activeFile = useFileStore((state) => state.activeFile);
  const setActiveFile = useFileStore((state) => state.setActiveFile);

  const fileList = Object.keys(files).sort();

  const getFileIcon = (filename: string) => {
    if (filename.endsWith('.tsx') || filename.endsWith('.ts')) return <FileCode2 className="w-4 h-4 text-blue-500" />;
    if (filename.endsWith('.css')) return <FileType className="w-4 h-4 text-orange-500" />;
    if (filename.endsWith('.json')) return <FileJson className="w-4 h-4 text-yellow-500" />;
    return <FileCode2 className="w-4 h-4 text-[var(--text-tertiary)]" />;
  };

  return (
    <div className="flex flex-col gap-0.5 p-2">
      {fileList.map((path) => {
        const file = files[path];
        const displayName = path.split('/').pop(); 
        const isActive = activeFile === path;

        return (
          <button
            key={path}
            onClick={() => setActiveFile(path)}
            className={clsx(
              "flex items-center gap-3 px-3 py-2 text-sm transition-all duration-150 rounded-md",
              isActive
                ? "bg-[var(--accent-light)] text-[var(--accent-primary)] font-medium border-l-4 border-[var(--accent-primary)] pl-2"
                : "text-[var(--text-secondary)] hover:bg-[#F3F4F6] hover:text-[var(--text-primary)] border-l-4 border-transparent pl-2"
            )}
          >
            {getFileIcon(path)}
            <span className="truncate">{displayName}</span>
          </button>
        );
      })}
    </div>
  );
}
