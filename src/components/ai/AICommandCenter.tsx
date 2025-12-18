"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, Loader2, Send, ArrowDown } from "lucide-react";
import { useFileStore } from "@/lib/store/useFileStore";
import ReactMarkdown from 'react-markdown';


export function AICommandCenter() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', text: string}[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const isGenerating = useFileStore((state) => state.isGenerating);
  const setIsGenerating = useFileStore((state) => state.setIsGenerating);
  const setFiles = useFileStore((state) => state.setFiles);
  const currentFiles = useFileStore((state) => state.files);

  const [loadingStep, setLoadingStep] = useState(0);
  const LOADING_STEPS = ["Analyzing Request...", "Designing UI...", "Writing Code...", "Polishing Styles..."];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
        setLoadingStep(0);
        interval = setInterval(() => {
            setLoadingStep(prev => (prev < LOADING_STEPS.length - 1 ? prev + 1 : prev));
        }, 3000);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const [showScrollButton, setShowScrollButton] = useState(false);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isGenerating]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const isBottom = scrollHeight - scrollTop - clientHeight < 100;
    setShowScrollButton(!isBottom);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating) return;

    const userMsg = prompt;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setPrompt("");
    setIsGenerating(true);
    
    try {
      const fileContext: Record<string, string> = {};
      Object.values(currentFiles).forEach(f => {
         if (!f.name.endsWith('.png') && !f.name.endsWith('.jpg')) {
             fileContext[`/${f.name}`] = f.content;
         }
      });

      const res = await fetch('/api/generate', {
        method: 'POST',
        body: JSON.stringify({ prompt: userMsg, files: fileContext }),
        headers: { 'Content-Type': 'application/json' }
      });
      
      const data = await res.json();
      
      if (data.files) {
        const newFiles = { ...currentFiles };
        const changedFileNames: string[] = [];

        Object.keys(data.files).forEach(path => {
            const fileName = path.split('/').pop() || '';
            newFiles[path] = {
                name: fileName,
                language: path.endsWith('css') ? 'css' : 'typescript',
                content: data.files[path].code
            };
            changedFileNames.push(fileName);
        });
        
        setFiles(newFiles);
        setMessages(prev => [...prev, { 
            role: 'assistant', 
            text: `I've updated the following files:\n\n${changedFileNames.map(f => `- \`${f}\``).join('\n')}\n\nLet me know if you need any other changes!` 
        }]);
      }
    } catch (error) {
      console.error("Generation failed", error);
      setMessages(prev => [...prev, { role: 'assistant', text: "Something went wrong while generating the code. Please try again." }]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col font-sans">
        {/* Chat History */}
        <div 
            ref={scrollRef} 
            onScroll={handleScroll}
            className="flex-1 p-6 overflow-y-auto space-y-6 relative"
        >
            {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-[var(--text-tertiary)] opacity-90">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-blue-100">
                        <Sparkles className="w-6 h-6 text-[var(--accent-primary)]" />
                    </div>
                    <p className="text-base font-medium text-[var(--text-primary)] mb-2">What shall we build?</p>
                    <p className="text-sm text-[var(--text-secondary)] mb-8 text-center max-w-xs">
                        I can help you build stunning web apps with React & Tailwind.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                        {[
                            "Landing Page 🚀",
                            "Dashboard UI 📊", 
                            "Login Form 🔐",
                            "Kanban Board 📋"
                        ].map((suggestion) => (
                            <button 
                                key={suggestion}
                                onClick={() => setPrompt(`Build a modern ${suggestion.replace(/ .*/, '').toLowerCase()} with a beautiful design.`)}
                                className="px-4 py-3 bg-white border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] rounded-xl text-sm font-medium transition-all shadow-sm hover:shadow-md text-left"
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>
                </div>
            )}
            
            {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${
                        msg.role === 'user' 
                        ? 'bg-white border border-[var(--accent-primary)]/30 text-[var(--text-primary)] rounded-br-none' 
                        : 'bg-[#F3F4F6] text-[var(--text-primary)] border border-transparent rounded-bl-none'
                    }`}>
                        <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-white prose-pre:border prose-pre:border-[var(--border-subtle)] prose-pre:text-[var(--text-primary)]">
                            <ReactMarkdown>
                                {msg.text}
                            </ReactMarkdown>
                        </div>
                    </div>
                </div>
            ))}


            {isGenerating && (
                <div className="flex justify-start">
                    <div className="bg-[#F3F4F6] rounded-xl px-4 py-3 flex flex-col gap-2 min-w-[200px]">
                        <div className="flex items-center gap-3">
                            <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-primary)]" />
                            <span className="text-[var(--text-primary)] text-sm font-medium animate-pulse">
                                {LOADING_STEPS[loadingStep]}
                            </span>
                        </div>
                        <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-[var(--accent-primary)] transition-all duration-500 ease-out"
                                style={{ width: `${((loadingStep + 1) / LOADING_STEPS.length) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
        
        {/* Scroll Bottom Button */}
        {showScrollButton && (
            <button
                onClick={() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })}
                className="absolute bottom-20 right-6 p-2 bg-white border border-gray-200 shadow-lg rounded-full text-gray-500 hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all z-10 animate-in fade-in zoom-in duration-200"
            >
                <ArrowDown className="w-5 h-5" />
            </button>
        )}

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="p-4 shrink-0 bg-white border-t border-[var(--border-subtle)]">
            <div className="relative flex items-center max-w-2xl mx-auto">
                <input 
                    type="text" 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe your app..."
                    className="w-full bg-[#F9FAFB] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-full py-3 pl-5 pr-12 focus:outline-none focus:border-[var(--accent-primary)] focus:bg-white focus:ring-1 focus:ring-[var(--accent-primary)] placeholder-[var(--text-tertiary)] text-sm transition-all"
                    disabled={isGenerating}
                />
                <button 
                    type="submit"
                    disabled={!prompt.trim() || isGenerating}
                    className="absolute right-1.5 p-2 bg-[var(--accent-primary)] text-white rounded-full hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                    <Send className="w-4 h-4" />
                </button>
            </div>
        </form>
    </div>
  );
}
