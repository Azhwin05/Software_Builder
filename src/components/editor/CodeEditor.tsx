"use client";

import Editor, { OnMount } from "@monaco-editor/react";
import { useFileStore } from "@/lib/store/useFileStore";
import { useRef } from "react";

export function CodeEditor() {
  const activeFile = useFileStore((state) => state.activeFile);
  const files = useFileStore((state) => state.files);
  const updateFileContent = useFileStore((state) => state.updateFileContent);
  
  const editorRef = useRef<any>(null);

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    
    // Configure editor - Define Custom Light Theme
    monaco.editor.defineTheme('calm-light', {
      base: 'vs', // Light base
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#FCFCFD', // Matches container bg
        'editor.foreground': '#111827',
        'editorLineNumber.foreground': '#9CA3AF',
        'editor.lineHighlightBackground': '#F3F4F6',
        'editorCursor.foreground': '#3B82F6',
      }
    });
    
    monaco.editor.setTheme('calm-light');
  };

  const file = activeFile ? files[activeFile] : null;

  if (!file) {
    return <div className="h-full flex items-center justify-center text-gray-500">No file selected</div>;
  }

  return (
    <Editor
      height="100%"
      path={activeFile || undefined} // Key for Monaco model caching
      defaultLanguage="typescript"
      language={file.language}
      value={file.content}
      onChange={(value) => {
         if (value !== undefined && activeFile) {
            updateFileContent(activeFile, value);
         }
      }}
      onMount={handleEditorMount}
      theme="calm-light" // Force custom light theme
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        wordWrap: "on",
        scrollBeyondLastLine: false,
        automaticLayout: true,
        padding: { top: 16 }
      }}
    />
  );
}
