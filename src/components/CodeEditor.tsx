import React from 'react';
import { Copy, Play, Save, ChevronRight, Trash2, Loader2, Sparkles } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { useChat } from '../context/ChatContext';

export const CodeEditor = () => {
  const { code, setCode, runCode, isCompiling } = useWorkspace();
  const { setInput } = useChat();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
  };

  const handleClear = () => {
    setCode('');
  };

  const handleVibeCheck = () => {
    setInput(`Analyze this code for vibes and bugs:\n\n\`\`\`typescript\n${code}\n\`\`\``);
  };

  return (
    <div className="flex flex-col h-full glass-panel rounded-lg overflow-hidden border-line">
      <div className="p-4 border-b border-line flex items-center justify-between bg-black/40">
        <div className="flex items-center gap-2">
          <ChevronRight size={18} className="text-accent" />
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">workspace.ts</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleVibeCheck}
            className="p-1.5 text-zinc-500 hover:text-accent transition-colors"
            title="Vibe Check (Send to AI)"
          >
            <Sparkles size={16} />
          </button>
          <button 
            onClick={handleClear}
            className="p-1.5 text-zinc-500 hover:text-red-500 transition-colors"
            title="Clear Editor"
          >
            <Trash2 size={16} />
          </button>
          <button 
            onClick={handleCopy}
            className="p-1.5 text-zinc-500 hover:text-ink transition-colors"
            title="Copy Code"
          >
            <Copy size={16} />
          </button>
          <button 
            onClick={runCode}
            disabled={isCompiling}
            className="p-1.5 text-zinc-500 hover:text-accent disabled:opacity-50 transition-colors"
            title="Run Code"
          >
            {isCompiling ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
          </button>
          <button className="p-1.5 text-zinc-500 hover:text-blue-500 transition-colors" title="Save">
            <Save size={16} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 relative">
        <div className="absolute left-0 top-0 w-12 h-full bg-black/20 border-r border-line flex flex-col items-center pt-4 text-[10px] font-mono text-zinc-600 select-none">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className="h-5 leading-5">{i + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-full bg-transparent pl-16 p-4 text-sm font-mono focus:outline-none resize-none text-zinc-300 leading-5"
          spellCheck={false}
        />
      </div>
      
      <div className="p-2 bg-zinc-900/50 border-t border-line flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase px-4">
        <span>TypeScript</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
};
