import { AppShell } from "@/components/layout/AppShell";
import { FileExplorer } from "@/components/files/FileExplorer";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { PreviewWindow } from "@/components/preview/PreviewWindow";
import { AICommandCenter } from "@/components/ai/AICommandCenter";

export default function BuilderPage() {
  return (
    <AppShell 
      sidebar={<FileExplorer />}
      editor={<CodeEditor />}
      preview={<PreviewWindow />}
      bottomPanel={<AICommandCenter />}
    />
  );
}
