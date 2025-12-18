import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { File } from '@/lib/store/useFileStore';

export async function downloadProject(files: Record<string, File>) {
  const zip = new JSZip();

  // Create generated folder structure
  Object.keys(files).forEach((path) => {
    const file = files[path];
    // Remove leading slash for zip path
    const zipPath = path.startsWith('/') ? path.slice(1) : path;
    zip.file(zipPath, file.content);
  });

  // Add a package.json if missing (basic scaffold)
  if (!files['/package.json']) {
    zip.file('package.json', JSON.stringify({
      name: "ai-generated-project",
      version: "1.0.0",
      dependencies: {
        "react": "^18.2.0",
        "react-dom": "^18.2.0",
        "lucide-react": "latest",
        "clsx": "latest",
        "tailwind-merge": "latest"
      }
    }, null, 2));
  }

  const content = await zip.generateAsync({ type: 'blob' });
  saveAs(content, 'project.zip');
}
