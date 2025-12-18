"use client";

import { ReactNode } from "react";

import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { FileCode2, Play, PanelLeft, Download, Sparkles, Maximize2, Minimize2 } from "lucide-react";
import clsx from "clsx";
import { useFileStore } from "@/lib/store/useFileStore";
import { downloadProject } from "@/lib/utils/download";
import { useState } from "react";

interface AppShellProps {
  sidebar?: ReactNode;
  editor?: ReactNode;
  preview?: ReactNode;
  bottomPanel?: ReactNode;
}

export function AppShell({
  sidebar,
  editor,
  preview,
  bottomPanel,
}: AppShellProps) {
  const files = useFileStore((state) => state.files);
  const [isFullScreenPreview, setIsFullScreenPreview] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden font-sans bg-[var(--bg-app)] text-[var(--text-primary)]">
      {/* HEADER: Clean & Minimal */}
      <header className="h-16 shrink-0 flex items-center justify-between px-8 bg-[var(--bg-panel)] border-b border-[var(--border-subtle)] z-20">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-light)] flex items-center justify-center border border-blue-100">
            <FileCode2 className="w-5 h-5 text-[var(--accent-primary)]" />
          </div>
          <h1 className="font-semibold text-lg tracking-tight text-[var(--text-primary)]">
            AI Builder PRO
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2 bg-[var(--accent-primary)] hover:bg-blue-600 text-white rounded-md text-sm font-medium transition-colors shadow-sm cursor-pointer">
            <Play className="w-4 h-4 fill-current" />
            Run
          </button>
          <button
            onClick={() => downloadProject(files)}
            className="flex items-center gap-2 px-4 py-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-gray-50 rounded-md text-sm font-medium transition-colors bg-white shadow-sm"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </header>

      {/* Main Workspace - Generous Spacing */}
      <div className="flex-1 overflow-hidden relative flex p-6 gap-6">
        <PanelGroup direction="horizontal">
          {/* LEFT COLUMN: EXPLORER & CHAT */}
          <Panel
            defaultSize={20}
            minSize={15}
            maxSize={30}
            className="flex flex-col gap-6"
          >
            <PanelGroup direction="vertical">
              {/* EXPLORER PANEL */}
              <Panel
                defaultSize={60}
                minSize={30}
                className="panel-base flex flex-col overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              >
                <div className="h-12 border-b border-[var(--border-subtle)] flex items-center px-6 bg-white">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    Explorer
                  </span>
                </div>
                <div className="flex-1 overflow-auto p-2 bg-white">
                  {sidebar || (
                    <div className="p-6 text-sm text-[var(--text-secondary)]">
                      No files
                    </div>
                  )}
                </div>
              </Panel>

              <PanelResizeHandle className="h-6 bg-transparent hover:bg-black/5 transition-colors rounded-xl my-[-12px] z-10" />

              {/* AI ASSISTANT PANEL */}
              <Panel
                defaultSize={40}
                minSize={20}
                className="panel-base flex flex-col overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              >
                <div className="h-10 border-b border-[var(--border-subtle)] flex items-center px-4 bg-white justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" />
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      AI Assistant
                    </span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col bg-white">
                  {bottomPanel}
                </div>
              </Panel>
            </PanelGroup>
          </Panel>

          <PanelResizeHandle className="w-6 bg-transparent hover:bg-black/5 transition-colors rounded-xl mx-[-12px] z-10" />

          {/* CENTER: EDITOR */}
          <Panel defaultSize={45} minSize={30}>
            <Panel
              defaultSize={100}
              minSize={30}
              className="flex flex-col overflow-hidden"
            >
              {/* Editor "Card" Container */}
              <div className="flex-1 flex flex-col bg-white border border-[var(--border-subtle)] rounded-[10px] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                {/* Editor Tabs - Minimal */}
                <div className="h-11 border-b border-[var(--border-subtle)] flex items-end px-2 bg-white">
                  <div className="px-5 py-2.5 bg-white border-b-2 border-[var(--accent-primary)] text-sm text-[var(--accent-primary)] font-medium">
                    App.tsx
                  </div>
                  <div className="px-5 py-2.5 text-sm text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] cursor-pointer transition-colors">
                    globals.css
                  </div>
                </div>

                {/* Editor Content Wrapper with Padding */}
                <div className="flex-1 relative py-3 bg-[#FCFCFD]">
                  {editor || (
                    <div className="p-10 text-center text-[var(--text-secondary)]">
                      Editor Component
                    </div>
                  )}
                </div>
              </div>
            </Panel>
          </Panel>

          <PanelResizeHandle className="w-6 bg-transparent hover:bg-black/5 transition-colors rounded-xl mx-[-12px] z-10" />

          {/* RIGHT: PREVIEW */}
          {/* RIGHT: PREVIEW */}
          <Panel
            defaultSize={35}
            minSize={20}
            className={clsx(
              "panel-base flex flex-col overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
              isFullScreenPreview && "fixed inset-4 z-50 shadow-2xl border-[var(--border-subtle)] rounded-xl"
            )}
            style={isFullScreenPreview ? { width: 'calc(100vw - 32px)', height: 'calc(100vh - 32px)' } : {}}
          >
            {/* Browser Frame */}
            <div className="h-10 border-b border-[var(--border-subtle)] bg-[#F9FAFB] flex items-center px-4 gap-3">
              <div className="flex gap-1.5 opacity-60">
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300 border border-gray-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300 border border-gray-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300 border border-gray-400"></div>
              </div>
              <div className="flex-1 mx-2 h-7 bg-white rounded border border-[var(--border-subtle)] flex items-center px-3 justify-center text-xs text-[var(--text-secondary)] font-mono shadow-sm">
                localhost:3000
              </div>
              <div className="flex items-center gap-2">
                 <button 
                  onClick={() => setIsFullScreenPreview(!isFullScreenPreview)}
                  className="p-1.5 hover:bg-gray-200 rounded text-[var(--text-secondary)] transition-colors"
                  title={isFullScreenPreview ? "Exit Full Screen" : "Full Screen"}
                 >
                    {isFullScreenPreview ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                 </button>
              </div>
            </div>
            <div className="flex-1 bg-white relative w-full h-full overflow-hidden">
             {/* Overlay to catch clicks during resize, removed in full screen */}
              {preview || (
                <div className="h-full flex items-center justify-center text-[var(--text-secondary)]">
                  Loading Preview...
                </div>
              )}
            </div>
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
}
