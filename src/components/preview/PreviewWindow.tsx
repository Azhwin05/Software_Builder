"use client";

import { SandpackProvider, SandpackLayout, SandpackPreview, SandpackConsole } from "@codesandbox/sandpack-react";
import { useFileStore } from "@/lib/store/useFileStore";
import { useMemo } from "react";

export function PreviewWindow() {
  const files = useFileStore((state) => state.files);

  // Transform our file store format to Sandpack's expected format
  const sandpackFiles = useMemo(() => {
    const formattedFiles: Record<string, string> = {};
    Object.entries(files).forEach(([path, file]) => {
      // Sandpack expects relative paths without leading slash usually.
      // We strip leading slash to match Sandpack's expected root structure.
       const cleanPath = path.replace(/^\//, '');
       // Safeguard against undefined content which crashes Sandpack
       formattedFiles[cleanPath] = file.content || "";
    });
    return formattedFiles;
  }, [files]);

  const activeFile = useFileStore((state) => state.activeFile);
  const sandpackActiveFile = activeFile ? activeFile.replace(/^\//, '') : 'App.tsx';

  // Determine template based on files
  const isStatic = useMemo(() => {
    return 'index.html' in sandpackFiles;
  }, [sandpackFiles]);

  return (
    <div className="h-full w-full">
      <SandpackProvider 
        template={isStatic ? "static" : "react-ts"}
        theme="dark"
        files={sandpackFiles}
        options={{
          externalResources: ["https://cdn.tailwindcss.com"],
          visibleFiles: isStatic ? ["index.html", "styles.css", "script.js"] : ["App.tsx", "index.css"],
          activeFile: sandpackActiveFile,
        }}
        customSetup={{
          dependencies: {
              "lucide-react": "latest",
               "clsx": "latest",
               "tailwind-merge": "latest",
               "framer-motion": "latest",
               "date-fns": "latest",
               "react-router-dom": "latest",
               "class-variance-authority": "latest",
               "@radix-ui/react-slot": "latest",
               "@radix-ui/react-dialog": "latest",
               "@radix-ui/react-dropdown-menu": "latest"
          }
        }}
        className="h-full w-full"
      >
        <SandpackLayout className="!h-full !border-none !rounded-none" style={{ height: '100%', minHeight: '100%' }}>
            <SandpackPreview 
              showNavigator={true}
              showOpenInCodeSandbox={false}
              showRefreshButton={true}
              className="!h-full"
              style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
            />
        </SandpackLayout>
      </SandpackProvider>
    </div>
  );
}
