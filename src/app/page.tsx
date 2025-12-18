import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-700/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-700/20 rounded-full blur-[100px]" />
        </div>

      <div className="z-10 text-center space-y-8 max-w-2xl px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-900 border border-gray-800 text-sm text-gray-400 mb-4">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>AI-Powered Software Builder</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500">
          Build software <br/> at the speed of thought.
        </h1>
        
        <p className="text-lg text-gray-400 max-w-xl mx-auto">
          Describe your idea in plain English. We generate the full stack code, create the repo, and deploy it instantly.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
            <Link 
                href="/builder"
                className="px-8 py-4 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
                Start Building
                <ArrowRight className="w-4 h-4" />
            </Link>
            <button className="px-8 py-4 bg-gray-900 text-white border border-gray-800 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                View Documentation
            </button>
        </div>
      </div>
    </div>
  );
}
