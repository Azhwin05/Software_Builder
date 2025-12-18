import { create } from 'zustand';

// Define the file structure expected by Sandpack and our editor
export interface File {
  name: string;
  language: string;
  content: string;
}

export interface FileSystemState {
  files: Record<string, File>; // Key is the path, e.g., "/src/App.tsx"
  activeFile: string | null;
  isGenerating: boolean;
  
  // Actions
  setFiles: (files: Record<string, File>) => void;
  updateFileContent: (path: string, content: string) => void;
  setActiveFile: (path: string) => void;
  createFile: (path: string, content?: string) => void;
  setIsGenerating: (isGenerating: boolean) => void;
}

const DEFAULT_FILES: Record<string, File> = {
  '/App.tsx': {
    name: 'App.tsx',
    language: 'typescript',
    content: `import React, { useState } from 'react';
import './index.css';

export default function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleClick = (value: string) => {
    if (value === '=') {
      try {
        setResult(eval(input).toString());
      } catch (e) {
        setResult('Error');
      }
    } else if (value === 'C') {
      setInput('');
      setResult('');
    } else {
      setInput(input + value);
    }
  };

  return (
    <div className="container">
      <div className="calculator-card">
        <h1 className="title">AI Calculator</h1>
        <div className="display">
          <div className="input-text">{input || '0'}</div>
          <div className="result-text">{result}</div>
        </div>
        <div className="grid">
          {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', 'C', '+', '='].map((btn) => (
            <button 
              key={btn} 
              onClick={() => handleClick(btn)}
              className={btn === '=' ? 'btn-equal' : btn === 'C' ? 'btn-clear' : 'btn'}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}`
  },
  '/index.css': {
    name: 'index.css',
    language: 'css',
    content: `  font-family: 'Inter', sans-serif;
  display: flex; 
  flex-direction: column; /* Changed from row/center to column to allow natural flow */
  align-items: center; 
  min-height: 100vh;
  background: #fdfdfd;
  color: #111827;
  padding: 2rem; /* Add padding to prevent edge touching */
  overflow: auto; /* Enable scrolling */

.title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  text-align: center;
  color: #374151;
}

.calculator-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  width: 320px;
  border: 1px solid #e5e7eb;
}

.display {
  background: #F3F4F6;
  padding: 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1.5rem;
  text-align: right;
  border: 1px solid #e5e7eb;
}

.input-text {
  font-size: 0.875rem;
  color: #6B7280;
  min-height: 1.25rem;
}

.result-text {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.btn {
  padding: 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
  background: white;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: all 0.1s;
}

.btn:hover {
  background: #F9FAFB;
  border-color: #d1d5db;
}

.btn-equal {
  grid-column: span 2;
  background: #3B82F6;
  color: white;
  border: none;
}

.btn-equal:hover {
  background: #2563EB;
}

.btn-clear {
  color: #EF4444;
  background: #FEF2F2;
  border-color: #FEE2E2;
}

.btn-clear:hover {
  background: #FEE2E2;
}`
  }
};

export const useFileStore = create<FileSystemState>((set) => ({
  files: DEFAULT_FILES,
  activeFile: '/App.tsx',
  isGenerating: false,
  
  setFiles: (files) => set({ files }),
  
  updateFileContent: (path, content) => set((state) => ({
    files: {
      ...state.files,
      [path]: {
        ...state.files[path],
        content
      }
    }
  })),
  
  setActiveFile: (path) => set({ activeFile: path }),
  
  createFile: (path, content = '') => set((state) => ({
    files: {
      ...state.files,
      [path]: {
        name: path.split('/').pop() || 'untitled',
        language: path.endsWith('.css') ? 'css' : 'typescript',
        content
      }
    }
  })),

  setIsGenerating: (isGenerating) => set({ isGenerating })
}));
