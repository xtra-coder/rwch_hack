import React from 'react';
import { Book, Code, Terminal, Zap, Shield, MessageSquare, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Docs = () => {
  const sections = [
    {
      title: "Getting Started",
      icon: <Zap size={16} className="text-accent" />,
      content: "VibeCode Debugger is an AI-powered technical dashboard designed to help developers maintain their flow state. Connect your profile to start persistent debugging streams."
    },
    {
      title: "AI Debug Stream",
      icon: <MessageSquare size={16} className="text-blue-500" />,
      content: "The AI Debug Stream uses Gemini 3.1 Pro to analyze your code snippets and provide real-time debugging advice. It tracks conversation history to maintain context."
    },
    {
      title: "Vibe Metrics",
      icon: <Terminal size={16} className="text-purple-500" />,
      content: "We measure 'Flow State', 'Latency', and 'Focus' using heuristic analysis of your interaction patterns. Aim for the green zone to maximize productivity."
    },
    {
      title: "Security & Privacy",
      icon: <Shield size={16} className="text-red-500" />,
      content: "Your code is analyzed in real-time but never stored permanently unless you explicitly save a debugging session. All data is encrypted at rest."
    }
  ];

  return (
    <div className="flex-1 flex flex-col gap-8 overflow-y-auto p-2 scrollbar-hide max-w-4xl mx-auto w-full">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <Book size={24} className="text-black" />
          </div>
          <h1 className="text-3xl font-mono font-bold tracking-tighter uppercase">Documentation</h1>
        </div>
        <p className="text-sm text-zinc-400 font-mono leading-relaxed">
          Master the art of vibe-coding. Learn how to leverage AI-driven insights to maintain your creative momentum and crush bugs faster.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel rounded-xl p-6 border-line hover:border-accent/30 transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-4">
              {section.icon}
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest group-hover:text-accent transition-colors">{section.title}</h3>
            </div>
            <p className="text-[11px] text-zinc-500 font-mono leading-relaxed mb-4">
              {section.content}
            </p>
            <div className="flex items-center gap-1 text-[10px] font-mono text-accent uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              Read More <ChevronRight size={10} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-panel rounded-xl p-8 border-line space-y-6">
        <h2 className="text-lg font-mono font-bold uppercase tracking-tighter flex items-center gap-2">
          <Code size={20} className="text-accent" />
          API Integration
        </h2>
        <div className="bg-black/60 rounded-lg p-4 font-mono text-[11px] text-zinc-400 border border-line overflow-x-auto">
          <div className="text-accent mb-2">// Initialize the Vibe Stream</div>
          <div>const vibe = new VibeDebugger({`{`}</div>
          <div className="pl-4">apiKey: process.env.VIBE_KEY,</div>
          <div className="pl-4">mode: 'flow-state'</div>
          <div>{`}`});</div>
          <div className="mt-4 text-accent mb-2">// Analyze code snippet</div>
          <div>const report = await vibe.analyze(codeSnippet);</div>
          <div>console.log(report.vibeScore); <span className="text-zinc-600">// Output: 84</span></div>
        </div>
        <p className="text-[10px] text-zinc-500 font-mono italic">
          * Note: The Vibe API is currently in private alpha. Contact support for early access.
        </p>
      </div>

      <div className="flex items-center justify-between pt-8 border-t border-line text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
        <span>Last Updated: Mar 27, 2026</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-accent transition-colors">Support</a>
          <a href="#" className="hover:text-accent transition-colors">Changelog</a>
        </div>
      </div>
    </div>
  );
};
